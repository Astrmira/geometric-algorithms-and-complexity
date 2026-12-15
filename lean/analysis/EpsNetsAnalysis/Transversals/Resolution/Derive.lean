module

public import EpsNetsAnalysis.Transversals.Resolution.Label

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

def rawLeaf (m k : Nat) := rootName m s!"deduce{k}"
def rawMid (m k : Nat) := rootName m s!"partial{k}"
def rawCase (m : Nat) := rootName m "realized"

-- 不假设子句来自正确的枚举器。每个实际被用到的初始子句都从规范编号推出。
def derive (m first stop : Nat) : CoreM Unit := do
  let w : Writer := ⟨m,plan m,mkBVar 0⟩
  let ns ← partSizes m
  let n := ns[0]!
  let d := over n coeff
  let ceiling := if stop == 0 then over d fan else min (over d fan) stop
  let bytes ← IO.FS.readBinFile (fileRoot m / "terms")
  let inner := {w with q := mkBVar 1}
  let mut offset := 0
  for _ in [:min n (first*fan*coeff)] do
    offset := offset + 2 + 2 * read2 bytes offset
  for t in [first:ceiling] do
    let width := min fan (d-t*fan)
    for k in [t*fan:t*fan+width] do
      let mut out := #[]
      for _ in [:min coeff (n-k*coeff)] do
        let (vs,c,endPos) := makeRow w bytes offset
        offset := endPos
        let pf := w.conclude c (inner.contradiction vs)
        out := out.push (holds w.assign c,pf)
      let block := pairTree (fun i => out[i]!) 0 out.size
      try
        w.add (rawLeaf m k) (applyAt (low m 0 k) w.assign) block.2
      catch ex =>
        throwError "第 {m} 分支初始子句从第 {k*coeff} 条起的块失败\n{ex.toMessageData}"
    let packet := pairTree (fun k =>
      (applyAt (low m 0 k) w.assign,applyAt (rawLeaf m k) w.q)) (t*fan) width
    w.add (rawMid m t) (applyAt (mid m 0 t) w.assign) packet.2

def completeCase (m : Nat) : CoreM Unit := do
  let w : Writer := ⟨m,plan m,mkBVar 0⟩
  let ns ← partSizes m
  let d := over (over ns[0]! coeff) fan
  let pf := pairTree (fun j =>
    (applyAt (mid m 0 j) w.assign,applyAt (rawMid m j) w.q)) 0 d
  w.add (rawCase m) (applyAt (grp m 0) w.assign) pf.2

def finishCase (m : Nat) : CoreM Unit := do
  let w : Writer := ⟨m,plan m,mkBVar 0⟩
  let no := mkConst (rootName m "unsat")
  let yes := applyAt (rawCase m) w.q
  w.add (rootName m "impossible") (mkConst ``False) (mkApp2 no w.assign yes)

end

end EpsNets3D.Transversals.Resolution
