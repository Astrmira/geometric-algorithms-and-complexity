module

public import EpsNetsAnalysis.Transversals.Resolution.Faces

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

open EpsNets3D.Transversals.Eleven

def Writer.selfPast (w : Writer) (j a : Nat) (pf : Expr) : Expr :=
  w.call ``Board.past_self #[litN j,litN a,less j 11,eqN 3,pf]

def Writer.endPast (w : Writer) (j : Nat) (target : Mark) (proof : Expr) : Expr :=
  if target.tag == 3 then mkApp target.pf proof else
    mkApp target.pf (w.call ``Board.initial_past #[litN j,litN 7,less j 11,eqB true,proof])

def Writer.progressRow (w : Writer) (vs : Array Mark) : Expr := Id.run do
  let l := vs[0]!
  if vs.size == 1 then
    let j := l.first
    return mkApp l.pf (w.call ``Board.past_last
      #[litN j,litN l.mask,atMost (w.m+2) j,less j 11,eqB true])
  let r := vs[1]!
  if vs.size == 3 then
    let t := vs[2]!
    let j := l.first
    let a := if t.tag == 3 then t.mask else 7
    let g := w.call ``Board.past_previous
      #[litN j,litN a,litN l.mask,less j 11,eqB true,l.pf,r.pf]
    return w.endPast j t g
  if l.tag == 3 then
    let j := l.first
    let b := l.mask
    if r.tag == 0 && r.mask == (b ||| (1 <<< j)) then
      return mkApp l.pf (w.selfPast j b r.pf)
    let a := if r.tag == 3 then r.mask else 7
    let u := if r.tag == 3 then r.pf else w.selfPast j a r.pf
    return mkApp l.pf (w.call ``Board.past_advance #[litN j,litN a,litN b,atMost a b,u])
  let k := l.mask.log2
  let a := l.mask ^^^ (1 <<< k)
  let j := if r.tag == 3 then r.first else r.mask.log2
  let g := w.call ``Board.past_other #[litN j,litN k,litN a,atMost (w.m+2) j,
    less j k,less k 11,less a (1 <<< j),eqN 3,l.pf]
  return w.endPast j r g

def Writer.wordRow (w : Writer) (vs : Array Mark) : Expr := Id.run do
  let prev := vs[0]!
  let has := prev.tag == 4
  let x := vs[if has then 1 else 0]!
  let y := vs[if has then 2 else 1]!
  let last := vs.back!
  let same := last.tag == 4
  let (t,k) := if same then (last.first,last.mask-1) else if has then
      (prev.first,w.p.following[prev.raw/2]!)
    else w.p.first[(x.mask,y.mask)]!
  let old := if has then prev.mask else 0
  let pre := if has then prev.pf else w.call ``Board.beginning #[litN t]
  let bd := less (t/4) w.m
  let left := if k == old then pre else
    w.call ``Board.skip #[litN t,litN old,litN k,bd,eqB true,pre]
  let small := less x.mask (1 <<< (w.m+2))
  if same then
    let out := w.call ``Board.next_same #[litN t,litN k,bd,small,left,litB x.yes,x.pf,y.pf]
    return mkApp last.pf out
  return w.call ``Board.dominates #[litN t,litN k,bd,less k w.p.word.size,small,left,x.pf,y.pf]

def Writer.contradiction (w : Writer) (vs : Array Mark) : Expr :=
  let ms := vs.filter (·.tag == 2)
  if !ms.isEmpty then w.signs ms (vs.filter (·.tag != 2))
  else if vs.any (·.tag == 1) then w.cuts vs
  else if vs.any (·.tag == 4) then w.wordRow vs
  else if vs.any (·.tag == 3) then w.progressRow vs
  else if vs.size == 2 && vs[0]!.yes then w.progressRow vs
  else if vs.size == 2 && vs[0]!.vset.length == vs[1]!.vset.length then w.wordRow vs
  else w.degreeRow vs


open EpsNets3D.Transversals.Eleven

def Writer.add (w : Writer) (name : Name) (target proof : Expr) : CoreM Unit := do
  addDecl (.thmDecl {
    name, levelParams := []
    type := mkForall `q .default w.board target
    value := mkLambda `q .default w.board proof })

def Writer.conclude (w : Writer) (c : Nat) (pf : Expr) : Expr :=
  let ty := mkApp2 (mkConst ``Miss) w.assign (litN c)
  mkApp3 (mkConst ``row_close) w.assign (litN c) (mkLambda `bad .default ty pf)

def makeRow (w : Writer) (b : ByteArray) (pos : Nat) : Array Mark × Nat × Nat := Id.run do
  let (c,stop) := orients b pos
  let mut row := #[]
  let inner := {w with q := mkBVar 1}
  for k in [:read2 b pos] do
    row := row.push (makeMark inner c (read2 b (pos+2+k*2)))
  return (row,c,stop)

end

end EpsNets3D.Transversals.Resolution
