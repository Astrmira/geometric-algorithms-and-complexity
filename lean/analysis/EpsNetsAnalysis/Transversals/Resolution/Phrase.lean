module

public import EpsNetsAnalysis.Transversals.Resolution.Plan
public import EpsNetsAnalysis.Transversals.Remaining.ElevenClause

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

open EpsNets3D.Transversals.Eleven

def litN (k : Nat) := mkRawNatLit k
def litB (b : Bool) := mkConst (if b then ``Bool.true else ``Bool.false)

def eqN (n : Nat) := mkApp2 (mkConst ``Eq.refl [.succ .zero]) (mkConst ``Nat) (litN n)
def eqB (b : Bool := true) := mkApp2 (mkConst ``Eq.refl [.succ .zero]) (mkConst ``Bool) (litB b)
def less (i j : Nat) := mkApp3 (mkConst ``lt_closed) (litN i) (litN j) (eqB true)
def atMost (i j : Nat) := mkApp3 (mkConst ``le_closed) (litN i) (litN j) (eqB true)

def initBook (m : Nat) : CoreM Unit := do
  let P := plan m
  let mut blocks := #[]
  for i in [:over P.labels.size 128] do
    blocks := blocks.push (litN (packN (P.labels.extract (i*128) (min ((i+1)*128) P.labels.size)) 24))
  let lookup := mkLambda `i .default (mkConst ``Nat) (selectExpr blocks 0 blocks.size)
  let typ := mkForall `i .default (mkConst ``Nat) (mkConst ``Nat)
  defineValue (mapName m) typ (mkApp (mkConst ``decodeAt) lookup)
  defineValue (wordName m) typ (mkApp (mkConst ``wordFrom) (litN (packN P.word 11)))
  defineValue (sizeName m) (mkConst ``Nat) (litN P.word.size)

structure Writer where
  m : Nat
  p : Plan
  q : Expr

def Writer.call (w : Writer) (f : Name) (args : Array Expr) : Expr :=
  mkAppN (mkApp4 (mkConst f) (litN w.m) (mkConst (sizeName w.m)) (mkConst (wordName w.m)) w.q) args

def Writer.board (w : Writer) : Expr :=
  mkApp3 (mkConst ``Board) (litN w.m) (mkConst (wordName w.m)) (mkConst (sizeName w.m))

def Writer.assign (w : Writer) : Expr :=
  w.call ``Board.assignment #[mkConst (mapName w.m)]

-- 在假设整行均不成立的作用域里，每个文字都给出相反的真值。
structure Mark where
  raw : Nat
  tag : Nat
  data : Nat
  pf : Expr
  deriving Inhabited

def Mark.yes (l : Mark) := l.raw.testBit 0
def Mark.mask (l : Mark) := l.data &&& 2047
def Mark.first (l : Mark) := l.data >>> 11
def Mark.vset (l : Mark) := ofMask l.mask

def makeMark (w : Writer) (c v : Nat) : Mark :=
  let var := v/2
  let k := w.p.labels[var]!
  let f := if v.testBit 0 then ``miss_neg else ``miss_pos
  ⟨v,k%8,k/8,mkApp5 (mkConst f) w.assign (litN c) (litN var) (eqB true) (mkBVar 0)⟩

def Mark.five (l : Mark) : Digits :=
  #[l.data % 16,l.data/16 % 16,l.data/256 % 16,l.data/4096 % 16,l.data/65536 % 16]

def Mark.minorMask (l : Mark) := asMask l.five.toList

def Writer.orient (w : Writer) (t : Mark) (order : Digits) : Bool × Expr := Id.run do
  let mut a := t.five
  let mut pos := t.yes
  let mut pf := if pos then w.call ``Board.dpos ((a.map litN) ++ #[t.pf])
    else w.call ``Board.dneg ((a.map litN) ++ #[eqB true,eqN 5,t.pf])
  for i in [:5] do
    if a[i]! == order[i]! then continue
    let mut j := a.idxOf order[i]!
    for _ in [:j-i] do
      let fn := #[``Board.flip0,``Board.flip1,``Board.flip2,``Board.flip3][j-1]!
      pf := w.call fn ((a.map litN) ++ #[litB pos,pf])
      pos := !pos
      a := a.swapIfInBounds (j-1) j
      j := j-1
  return (pos,pf)

def Mark.vertex (t : Mark) (base : Nat) : Nat := (t.mask ^^^ base).log2

def numberArgs (xs : List Nat) : Array Expr := xs.toArray.map litN
def bounds (xs : List Nat) : Array Expr := xs.toArray.map (fun i => less i 11)

end

end EpsNets3D.Transversals.Resolution
