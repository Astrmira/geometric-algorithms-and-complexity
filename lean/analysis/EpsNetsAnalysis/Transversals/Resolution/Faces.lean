module

public import EpsNetsAnalysis.Transversals.Resolution.Orient

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

open EpsNets3D.Transversals.Eleven

def locate (vs : Array Mark) (key : Nat) : Mark :=
  (vs.find? (fun t => t.mask == key)).get!

def Writer.subface (w : Writer) (whole small : Mark) : Expr :=
  mkApp small.pf (w.call ``Board.sub #[litN whole.mask,litN small.mask,
    atMost whole.vset.length 4,eqN whole.mask,whole.pf])

def Writer.cuts (w : Writer) (vs : Array Mark) : Expr := Id.run do
  if vs.size == 4 then
    let mask := vs.foldl (fun a l => a ||| l.mask) 0
    let xs := ofMask mask
    let ps := xs.toArray.map (fun i => (locate vs (mask ^^^ (1 <<< i))).pf)
    return w.call ``Board.omit_one (numberArgs xs ++ bounds xs ++ #[eqN 4] ++ ps)
  let u := (vs.find? (·.tag == 1)).get!
  if vs.size == 2 then
    let t := (vs.find? (·.tag == 0)).get!
    let sub := w.call ``Board.sub #[litN t.mask,litN u.mask,atMost 4 4,eqN t.mask,t.pf]
    return mkApp u.pf (w.call ``Board.face_cut #[litN u.mask,sub])
  if vs.size == 3 then
    let (x,y) := (vs[1]!,vs[2]!)
    let shared := x.mask &&& y.mask
    let order := [shared.log2,(x.mask ^^^ shared).log2,(y.mask ^^^ shared).log2]
    return w.call ``Board.no_isolated (numberArgs order ++ bounds order ++ #[eqN 3,u.pf,x.pf,y.pf])
  let xs := u.vset
  let two := fun (i : Nat) => (locate vs (u.mask ^^^ (1 <<< i))).pf
  let r := (vs.find? (fun l => l.tag == 0 && l.mask == u.mask)).get!
  let ans := w.call ``Board.face_three (numberArgs xs ++ bounds xs ++ #[u.pf,two xs[2]!,
    two xs[1]!,two xs[0]!])
  return mkApp r.pf ans

def Writer.atLinks (w : Writer) (vs : Array Mark) (base : Nat) (positive : Bool) :
    Nat × Expr := Id.run do
  let mut pf := mkConst ``True.intro
  let mut mask := 0
  for l in vs do
    let x := l.mask ^^^ base
    let q := w.call ``Board.check_one #[litN base,litN x.log2,litB positive,less x.log2 11,l.pf]
    pf := if mask == 0 then q else w.call ``Board.combine
      #[litN base,litN mask,litN x,litB positive,pf,q]
    mask := mask ||| x
  return (mask,pf)

def Writer.degreeRow (w : Writer) (vs : Array Mark) : Expr := Id.run do
  let l := vs[0]!
  if vs.size == 1 then
    let ix := l.vset
    let i := ix[2]!-2
    let j := ix[3]!-2
    let near := mkApp4 (mkConst ``adjacent_closed) (litN w.m) (litN i) (litN j) (eqB true)
    return mkApp l.pf (w.call ``Board.ring_face
      #[litN i,litN j,less i w.m,less j w.m,near])
  if vs.size == 2 then return w.subface vs[1]! l
  let base := vs.foldl (fun a l => a &&& l.mask) 2047
  let card := (ofMask base).length
  let bd := mkApp2 (mkConst ``shape_closed) (litN base) (eqB true)
  if vs[1]!.yes then
    let (mask,all) := w.atLinks vs base true
    let sz := less (if card == 2 then w.m else 2) (ofMask mask).length
    return w.call ``Board.not_many #[litN base,litN mask,bd,eqN 0,sz,all]
  let (mask,all) := w.atLinks (vs.extract 1 vs.size) base false
  let sz := less 11 ((ofMask (mask ||| base)).length + (if card == 2 then 3 else 2))
  let source := if base == l.mask then l.pf else w.call ``Board.sub
    #[litN l.mask,litN base,atMost l.vset.length 4,eqN l.mask,l.pf]
  return w.call ``Board.not_few #[litN base,litN mask,bd,sz,source,all]

end

end EpsNets3D.Transversals.Resolution
