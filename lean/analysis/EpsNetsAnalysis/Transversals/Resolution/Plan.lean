module

public import EpsNetsAnalysis.Transversals.Resolution.Maker

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
open Lean Lean.Elab Lean.Elab.Command
meta section

-- 此处只产生候选编号。即便编号错了，内核仍会检查每个文字与赋值的对应。
abbrev Digits := Array Nat

partial def subsets (xs : List Nat) (k : Nat) : List (List Nat) :=
  if k = 0 then [[]] else
  match xs with
  | [] => []
  | i::ys => (subsets ys (k-1)).map (i :: ·) ++ subsets ys k

def asMask (xs : List Nat) := xs.foldl (fun a i => a ||| (1 <<< i)) 0
def fields (xs : List Nat) := xs.foldr (fun i a => 16*a+i) 0
def ofMask (a : Nat) : List Nat := (List.range 11).filter fun i => a.testBit i

def rimOrder (m : Nat) : Digits := Id.run do
  let mut ar : Digits := #[0,1,2]
  for k in [1:m] do
    ar := ar.push (2+(if k%2 == 1 then (k+1)/2 else m-k/2))
  return ar

def faceWord (m : Nat) : Digits := Id.run do
  let xs := rimOrder m
  let mut ar := #[]
  for j in [3:m+2] do
    for k in [3,2,1] do
      for b in subsets (xs.extract 0 j).toList k do
        ar := ar.push (asMask (xs[j]! :: b))
  return ar

def shiftPoint (m t i : Nat) : Nat :=
  if i < 2 then if t.testBit 0 then 1-i else i else
  let d := t/4
  let k := i-2
  2 + (if t.testBit 1 then (d+m-k)%m else (d+k)%m)

def shiftMask (m t a : Nat) : Nat := asMask ((ofMask a).map (shiftPoint m t))

structure Plan where
  labels : Digits
  word : Digits
  first : Std.HashMap (Nat × Nat) (Nat × Nat)
  following : Std.HashMap Nat Nat

def plan (m : Nat) : Plan := Id.run do
  let mut labels : Digits := #[0]
  let xs := List.range 11
  for a in subsets xs 5 do labels := labels.push (8 * fields a + 2)
  for a in subsets xs 3 do labels := labels.push (8 * asMask a + 1)
  for k in [4,3,2] do
    for a in subsets xs k do labels := labels.push (8 * asMask a)
  for j in [m+2:11] do
    for mask in [8:(1 <<< j)] do
      if (ofMask mask).length == 3 then
        labels := labels.push (8 * (2048*j + mask) + 3)
  let word := faceWord m
  let mut first : Std.HashMap (Nat × Nat) (Nat × Nat) := {}
  let mut following : Std.HashMap Nat Nat := {}
  for u in [:4*m] do
    let t := u ^^^ 2
    let mut prev := 0
    for k in [:word.size] do
      let a := word[k]!
      let b := shiftMask m t a
      if a == b then continue
      if prev == 0 then first := first.insert (a,b) (t,k)
      else following := following.insert prev k
      prev := labels.size
      labels := labels.push (8 * (2048*t + (k+1)) + 4)
  return ⟨labels,word,first,following⟩

def packN (xs : Digits) (width : Nat) := xs.foldr (fun a c => (c <<< width) + a) 0

def wordName (m : Nat) := rootName m "word"
def mapName (m : Nat) := rootName m "symbols"
def sizeName (m : Nat) := rootName m "length"

partial def selectExpr (xs : Array Expr) (i n : Nat) : Expr :=
  if n ≤ 1 then xs[i]! else
  let k := i+n/2
  let test := mkApp2 (mkConst ``Nat.blt) (mkBVar 0) (mkRawNatLit k)
  mkApp4 (mkConst ``cond [.succ .zero]) (mkConst ``Nat) test
    (selectExpr xs i (n/2)) (selectExpr xs k (n-n/2))

def defineValue (name : Name) (type value : Expr) : CoreM Unit :=
  addDecl (.defnDecl { name,levelParams := [],type,value,hints := .regular 1, safety := .safe }) (forceExpose := true)

end

end EpsNets3D.Transversals.Resolution
