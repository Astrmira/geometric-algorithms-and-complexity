module

public import EpsNetsAnalysis.Transversals.FiniteScale.Packet

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

/- 表中所有编号和权重均由内核重新核验。异组检验的首点由实际命中点代入。 -/
def small : List IntPt3 := [
  (438, 376, 379),
  (334, -239, 284),
  (456, 392, -561),
  (150, 223, -157),
  (627, 497, 582),
  (267, 269, -330),
  (-121, -329, 173),
  (136, -35, 241),
  (-712, 103, 528),
  (335, -216, 261),
  (87, 15, 232),
  (-341, 57, -385),
  (-653, 310, 601),
  (-36, 147, 242),
  (285, 292, -367),
  (543, -488, 474),
  (-624, -7, -589)]

def setA : Packet := ⟨small, [0, 2, 7, 8, 11, 15],
  [4, 6, 12, 16], 7, 2⟩

def localA : List Rule := [
  ⟨1,10,0,7,8,false⟩,
  ⟨3,4,0,2,8,false⟩,
  ⟨14,16,0,2,11,false⟩,
  ⟨9,13,0,7,8,false⟩,
  ⟨6,12,2,7,8,false⟩]

def afterA : List Rule := [
  ⟨0,1,0,7,11,false⟩,
  ⟨0,3,0,2,11,false⟩,
  ⟨0,5,0,2,11,false⟩,
  ⟨0,10,0,2,8,false⟩,
  ⟨0,13,0,2,8,false⟩,
  ⟨0,14,0,2,11,false⟩,
  ⟨0,9,0,2,11,false⟩,
  ⟨0,4,16,2,8,true⟩,
  ⟨0,6,0,2,8,false⟩]

def beforeA : List Rule := [
  ⟨0,1,7,11,15,false⟩,
  ⟨0,3,2,7,11,false⟩,
  ⟨0,5,2,7,11,false⟩,
  ⟨0,10,2,7,8,false⟩,
  ⟨0,13,2,7,8,false⟩,
  ⟨0,14,2,7,11,false⟩,
  ⟨0,9,2,11,15,false⟩,
  ⟨0,4,16,0,8,true⟩,
  ⟨0,6,12,0,8,true⟩]

def setB : Packet := ⟨base, [1, 8, 9, 11, 14, 15],
  [4, 6, 17, 18], 8, 3⟩

def localB : List Rule := [
  ⟨0,16,9,11,14,false⟩,
  ⟨3,4,1,8,15,false⟩,
  ⟨5,7,1,14,15,false⟩,
  ⟨6,17,1,8,9,false⟩,
  ⟨2,13,18,8,9,true⟩,
  ⟨4,12,1,8,11,false⟩,
  ⟨3,10,13,8,11,true⟩,
  ⟨0,2,18,8,9,true⟩,
  ⟨2,3,16,1,14,true⟩]

def afterB : List Rule := [
  ⟨0,0,8,14,15,false⟩,
  ⟨0,2,1,8,9,false⟩,
  ⟨0,3,1,9,11,false⟩,
  ⟨0,5,1,8,9,false⟩,
  ⟨0,7,1,9,15,false⟩,
  ⟨0,10,1,8,9,false⟩,
  ⟨0,16,1,8,9,false⟩,
  ⟨0,13,8,14,15,false⟩,
  ⟨0,12,1,9,11,false⟩,
  ⟨0,4,17,1,9,true⟩]

def beforeB : List Rule := [
  ⟨0,0,1,14,15,false⟩,
  ⟨0,2,8,9,11,false⟩,
  ⟨0,3,1,8,11,false⟩,
  ⟨0,5,8,9,11,false⟩,
  ⟨0,7,1,11,15,false⟩,
  ⟨0,10,8,9,11,false⟩,
  ⟨0,16,8,9,11,false⟩,
  ⟨0,13,1,14,15,false⟩,
  ⟨0,12,1,11,15,false⟩,
  ⟨0,4,17,1,8,true⟩]


def nearTest (P : Packet) (R : List Rule) (n : ℕ) : Bool :=
  (List.range n).all fun i =>
    (decide ((List.range P.data.length).map (P.pt i) = P.group i)) &&
    R.all (fun r => r.geo P i (P.pt i r.a))

def farTest (P : Packet) (U V : List Rule) (n : ℕ) : Bool :=
  (List.range n).all fun i =>
    (List.range n).all fun j =>
      decide (i=j) || P.skip.all fun a =>
        (if i < j then U else V).all fun r => r.geo P i (P.pt j a)

def threeTest (P : Packet) (i j k : ℕ) : Bool :=
  P.live.all fun a => P.live.all fun b => P.live.all fun c =>
    obstruction (P.pt i a) (P.pt j b) (P.pt k c) (P.pt j 11) (P.pt j 15) true

def triplets (P : Packet) (n : ℕ) : Bool :=
  (List.range n).all fun i =>
    (List.range n).all fun j =>
      (List.range n).all fun k =>
        decide (¬(i<j ∧ j<k)) || threeTest P i j k

set_option maxHeartbeats 0
set_option maxRecDepth 10000

theorem tablesA :
    tested setA localA false setA.k = true ∧
    tested setA afterA true (setA.cap+1) = true ∧ reduced setA afterA = true ∧
    tested setA beforeA true (setA.cap+1) = true ∧ reduced setA beforeA = true ∧
    nearTest setA localA 3 = true := by
  decide +kernel

theorem tablesB :
    tested setB localB false setB.k = true ∧
    tested setB afterB true (setB.cap+1) = true ∧ reduced setB afterB = true ∧
    tested setB beforeB true (setB.cap+1) = true ∧ reduced setB beforeB = true ∧
    nearTest setB localB 6 = true := by
  decide +kernel

end
end EpsNets3D.Transversals.FiniteScale
