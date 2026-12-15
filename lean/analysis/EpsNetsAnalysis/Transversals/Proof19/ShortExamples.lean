module

public import EpsNetsAnalysis.Transversals.Proof19.ShortMoment

@[expose] public section
namespace EpsNets3D.Transversals.Hard.SparseCode
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Packing

def binary : List (List ℕ) :=
  [[1,7,16],[7,8,14],[6,10,16],[12,17,18],[11,13,17],
    [4,18,19],[2,3,17],[2,5,15],[3,6,9],[0,8,11]]

set_option maxRecDepth 6000 in
set_option maxHeartbeats 4000000 in
theorem binary_moment : Checked (ZMod 2) 20 3 10 2 2 binary :=
  certify rfl (by decide +kernel) (by decide +kernel) (by rw [ZMod.card])
    (by decide +kernel)

set_option maxRecDepth 6000 in
theorem binary_optimum : opt (family 20 binary) = 5 :=
  optimum (w:=19) (h:=1) (t:=4) (L:=[2,6,7,11,18]) rfl
    (by decide +kernel) (by decide +kernel) rfl

def ternaryFour : List (List ℕ) :=
  [[3,6,10,18],[2,8,14,21],[3,16,17,21],[0,9,13,15],[4,12,13,19],
    [7,10,19,20],[5,11,14,19]]

set_option maxRecDepth 6000 in
set_option maxHeartbeats 4000000 in
theorem ternaryFour_moment : Checked (ZMod 3) 22 4 7 2 2 ternaryFour :=
  certify rfl (by decide +kernel) (by decide +kernel) (by rw [ZMod.card])
    (by decide +kernel)

set_option maxRecDepth 6000 in
theorem ternaryFour_optimum : opt (family 22 ternaryFour) = 4 :=
  optimum (w:=19) (h:=3) (t:=3) (L:=[10,13,14,16]) rfl
    (by decide +kernel) (by decide +kernel) rfl

def binarySix : List (List ℕ) :=
  [[0,11,17],[2,17,21],[8,11,15],[5,6,8],[10,14,19],
    [9,14,18],[4,13,14],[1,12,20],[10,12,15]]

set_option maxRecDepth 6000 in
set_option maxHeartbeats 4000000 in
theorem binarySix_moment : Checked (ZMod 2) 22 3 9 4 3 binarySix :=
  certify rfl (by decide +kernel) (by decide +kernel) (by rw [ZMod.card])
    (by decide +kernel)

set_option maxRecDepth 6000 in
theorem binarySix_optimum : opt (family 22 binarySix) = 4 :=
  optimum (w:=19) (h:=3) (t:=3) (L:=[8,12,14,17]) rfl
    (by decide +kernel) (by decide +kernel) rfl

end
end EpsNets3D.Transversals.Hard.SparseCode
