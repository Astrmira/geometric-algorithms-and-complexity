module

public import EpsNetsAnalysis.Transversals.Resolution.Maker
public import EpsNetsAnalysis.Transversals.Resolution.Chain

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

-- 只读前置命题的编号。叶项的内容由内核在证明应用时再核实。
partial def nth (p : Expr) (i n : Nat) : Expr :=
  if n ≤ 1 then p else if i < n/2 then nth p.appFn!.appArg! i (n/2)
  else nth p.appArg! (i-n/2) (n-n/2)

def rowNum (m j n k : Nat) : CoreM Nat := do
  let some exp := (← getConstInfo (low m j (k/coeff))).value? | throwError "未找到子句"
  let prop := nth exp.bindingBody! (k%coeff) (min coeff (n-(k/coeff)*coeff))
  let .lit (.natVal c) := prop.appArg! | throwError "子句缺少编码"
  return c

def rowsBefore (ns : Array Nat) := ns.foldl (fun xs k => xs.push (xs.back!+k)) #[0]
partial def findPart (offs : Array Nat) (id i j : Nat) : Nat :=
  if j ≤ i+1 then i else
  let k := (i+j)/2
  if id < offs[k]! then findPart offs id i k else findPart offs id k j

def aVar := mkBVar 1
def hVar := mkBVar 0

abbrev Item := Nat × Expr
def ready (pre : Expr) (c : Nat) (p : Expr) : Item :=
  let f := mkLambda `a .default dom (mkLambda `h .default (mkApp pre (mkBVar 0)) p)
  (c,mkApp3 (mkConst ``Chain.mk) pre (mkRawNatLit c) f)
def visible (m j : Nat) (ns offs : Array Nat) (id : Nat) : CoreM Item := do
  let k := findPart offs id 0 (j+1)
  let n := ns[k]!
  let i := id-offs[k]!
  let c ← rowNum m k n i
  if k < j then
    return ready (mkConst (prior m j)) c (rowProof (branch hVar k j) n i)
  let q := i/coeff
  let p := mkApp2 (mkConst (piece m j q)) aVar hVar
  return ready (mkConst (prior m j)) c (branch p (i%coeff) (min coeff (n-q*coeff)))

def evens : Nat := ((1 <<< 40000)-1)/3

def resolve (pre : Expr) (u v : Item) : Item :=
  let shared := ((u.1 &&& (v.1 >>> 1)) ||| (v.1 &&& (u.1 >>> 1))) &&& evens
  let i := shared.log2 / 2
  let (x,y) := if u.1.testBit (2*i) then (u,v) else (v,u)
  (((x.1 ^^^ (1 <<< (2*i))) ||| (y.1 ^^^ (1 <<< (2*i+1)))),mkApp4 (mkConst ``Chain.step) pre (mkRawNatLit i) x.2 y.2)

def certify (pre : Expr) (u : Item) : Expr :=
  let c := mkRawNatLit u.1
  let eq := mkApp2 (mkConst ``Eq.refl [.succ .zero]) (mkConst ``Nat) c
  mkApp6 (mkConst ``Chain.result) pre u.2 c eq aVar hVar

def finishWork (m j n : Nat) : CoreM Unit := do
  let d := over n coeff
  let pf := pairTree (fun t =>
    let p := pairTree (fun k =>
      (applyAt (low m j k) aVar,mkApp2 (mkConst (piece m j k)) aVar hVar))
      (t*fan) (min fan (d-t*fan))
    (applyAt (mid m j t) aVar,p.2)) 0 (over d fan)
  prove (stage m j) (prior m j) (applyAt (grp m j) aVar) pf.2

-- 本块只可使用更早的块。当前块内的局部结论也必须逐一建立。
def work (m j : Nat) : CoreM Unit := do
  let ns ← partSizes m
  let offs := rowsBefore ns
  let b ← IO.FS.readBinFile (fileRoot m / s!"{j}.trace")
  let n := ns[j]!
  let mut pos := 0
  let mut cache : Std.HashMap Nat Item := {}
  let pre := mkConst (prior m j)
  for k in [:over n coeff] do
    let mut ar := #[]
    let first := offs[j]! + k*coeff
    for i in [:min coeff (n-k*coeff)] do
      let ct := read2 b pos
      pos := pos+2
      let mut out : Item := (0, mkConst ``True.intro)
      for l in [:ct] do
        let id := read4 b pos
        pos := pos+4
        let u ← if id ≥ first then do
          if id ≥ first+i then throwError "行号无效"
          pure ar[id-first]!
        else do
          match cache[id]? with
          | some x => pure x
          | none =>
            let x ← visible m j ns offs id
            cache := cache.insert id x
            pure x
        out := if l = 0 then u else resolve pre out u
      if out.1 != (← rowNum m j n (k*coeff+i)) then throwError "第 {k*coeff+i} 行归结与目标不符"
      ar := ar.push out
    let pf := pairTree (fun i => (holds aVar ar[i]!.1,certify pre ar[i]!)) 0 ar.size
    prove (piece m j k) (prior m j) (applyAt (low m j k) aVar) pf.2
  if pos != b.size then throwError "未读完归结提示"
  finishWork m j n


def batch (m lo hi : Nat) : CoreM Unit := do
  let ns ← partSizes m
  let bound := if hi = 0 then ns.size else min hi ns.size
  for j in [lo:bound] do work m j

-- 从第零块递推得到最后一块的空子句。重排与重复引用只影响项的大小。
def assemble (m : Nat) : CoreM Unit := do
  let ns ← partSizes m
  let mut ar := #[(applyAt (grp m 0) aVar,hVar)]
  for j in [1:ns.size] do
    let prev := pairTree (fun i => ar[i]!) 0 j
    let next := mkApp2 (mkConst (stage m j)) aVar prev.2
    ar := ar.push (applyAt (grp m j) aVar,next)
  let p := rowProof ar.back!.2 ns.back! (ns.back!-1)
  prove (rootName m "unsat") (grp m 0) (mkConst ``False) (mkApp2 (mkConst ``Holds.absurd) aVar p)

end

end EpsNets3D.Transversals.Resolution
