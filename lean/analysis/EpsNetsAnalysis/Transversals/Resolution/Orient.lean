module

public import EpsNetsAnalysis.Transversals.Resolution.Phrase

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

open EpsNets3D.Transversals.Eleven

def Writer.pluckerRow (w : Writer) (ms : Array Mark) (common union0 : Nat) : Expr := Id.run do
  let t := ofMask common
  let vs := ofMask (union0 ^^^ common)
  let xs := vs.toArray
  let pairs := #[(0,1),(2,3),(0,2),(1,3),(0,3),(1,2)]
  let mut s := #[]
  let mut proofs := #[]
  for p in pairs do
    let order := t.toArray ++ #[xs[p.1]!,xs[p.2]!]
    let l := (ms.find? (fun l => l.minorMask == asMask order.toList)).get!
    let (b,h) := w.orient l order
    s := s.push b
    proofs := proofs.push h
  let test := eqB (s[0]! == s[1]!)
  return w.call ``Board.gp (numberArgs (t ++ vs) ++ (s.map litB) ++ #[test,test] ++ proofs)

def Writer.radonRow (w : Writer) (ms other : Array Mark) (union0 : Nat) : Expr := Id.run do
  let vs := ofMask union0
  let mut proofs := #[]
  let mut positive := 0
  let mut k := 0
  let mut first := false
  for x in vs do
    let key := union0 ^^^ (1 <<< x)
    let l := (ms.find? (fun t => t.minorMask == key)).get!
    if k == 0 then first := l.yes
    if l.yes != k.testBit 0 then positive := positive ||| (1 <<< x)
    proofs := proofs.push ((w.orient l (ofMask key).toArray).2)
    k := k+1
  let (a,u) := if other.isEmpty then
      let small := if (ofMask positive).length < 2 then positive else union0 ^^^ positive
      if small == 0 then (0,w.call ``Board.empty #[])
      else (small,w.call ``Board.single #[litN small.log2,less small.log2 11])
    else
      let l := other[0]!
      (l.mask,if l.tag == 1 then l.pf else w.call ``Board.face_cut #[litN l.mask,l.pf])
  let p := first == a.testBit vs[0]!
  return w.call ``Board.radon (numberArgs vs ++ #[litN a,litB p,eqB true,less vs[5]! 11,u] ++ proofs)

def Writer.sideRow (w : Writer) (ms : Array Mark) (l : Mark) : Expr := Id.run do
  let t := l.vset
  let a := numberArgs t
  if ms.size == 2 then
    let x := (l.mask ^^^ ms[0]!.minorMask).log2
    let y := (l.mask ^^^ ms[1]!.minorMask).log2
    let (b,u) := w.orient ms[0]! (t.toArray.push x)
    let (_,v) := w.orient ms[1]! (t.toArray.push y)
    return w.call ``Board.opposite (a ++ #[litN x,litN y,litB b,eqB true,eqN 4,less x 11,
      less y 11,eqB false,eqB false,l.pf,u,v])
  let mut z := 0
  let mut proof := l.pf
  let mut pos := false
  for h in ms do
    let y := h.minorMask ^^^ l.mask
    let x := y.log2
    let (b,u) := w.orient h (t.toArray.push x)
    let one := w.call ``Board.side_one (a ++ #[litN x,litB b,less x 11,u])
    pos := b
    proof := if z == 0 then one else
      w.call ``Board.side_both (a ++ #[litN z,litN y,litB b,proof,one])
    z := z ||| y
  let face := w.call ``Board.all_sides (a ++ #[litN z,litB pos,eqB true,eqN 4,eqN 11,proof])
  return mkApp l.pf face

def Writer.signs (w : Writer) (ms other : Array Mark) : Expr :=
  if ms.size == 6 then
    let common := ms.foldl (fun a l => a &&& l.minorMask) 2047
    let total := ms.foldl (fun a l => a ||| l.minorMask) 0
    if common == 0 then w.radonRow ms other total else w.pluckerRow ms common total
  else if ms.size == 1 then
    let l := ms[0]!
    let u := l.five
    let i := u[2]!-2
    let j := u[3]!-2
    let k := u[4]!-2
    mkApp l.pf (w.call ``Board.ring_sign #[litN i,litN j,litN k,less i j,less j k,less k w.m])
  else w.sideRow ms other[0]!

end

end EpsNets3D.Transversals.Resolution
