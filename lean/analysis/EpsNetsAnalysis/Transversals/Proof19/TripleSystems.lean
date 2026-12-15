module

public import EpsNetsAnalysis.Transversals.Proof19.PackedRows

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Packing
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

/-- 顶点按实验脚本的零起始编号列出。 -/
def sts : List (List ℕ) :=
  [[0,1,4],[1,2,5],[2,3,6],[3,4,7],[4,5,8],[5,6,9],
    [6,7,10],[7,8,11],[8,9,12],[9,10,13],[10,11,14],[11,12,15],
    [12,13,16],[13,14,17],[14,15,18],[0,15,16],[1,16,17],[2,17,18],
    [0,3,18],[0,2,9],[1,3,10],[2,4,11],[3,5,12],[4,6,13],
    [5,7,14],[6,8,15],[7,9,16],[8,10,17],[9,11,18],[0,10,12],
    [1,11,13],[2,12,14],[3,13,15],[4,14,16],[5,15,17],[6,16,18],
    [0,7,17],[1,8,18],[0,5,11],[1,6,12],[2,7,13],[3,8,14],
    [4,9,15],[5,10,16],[6,11,17],[7,12,18],[0,8,13],[1,9,14],
    [2,10,15],[3,11,16],[4,12,17],[5,13,18],[0,6,14],[1,7,15],
    [2,8,16],[3,9,17],[4,10,18]]

set_option maxRecDepth 8000 in
set_option maxHeartbeats 3000000 in
theorem sts_lower : pass 19 sts 0 [] 10 = true := by
  decide +kernel

theorem sts_cover : opt (family 19 sts) = 11 :=
  optimum (L:=[1,2,5,7,11,12,13,14,15,17,18]) rfl sts_lower (by decide +kernel) rfl

set_option maxRecDepth 8000 in
theorem sts_example : Example 19 3 57 11 (1/2) sts :=
  example_of (by decide) (by decide) rfl (by decide +kernel) (by decide +kernel)
    sts_cover (by norm_num) (by norm_num) (by norm_num)

/-- 顶点按实验脚本的零起始编号列出。 -/
def four : List (List ℕ) :=
  [[0,4,8,12],[1,5,9,13],[2,6,10,14],[3,7,11,15],[0,5,10,15],[1,4,11,14],
    [2,7,8,13],[3,6,9,12],[0,6,11,13],[1,7,10,12],[2,4,9,15],[3,5,8,14],
    [0,7,9,14],[1,6,8,15],[2,5,11,12],[3,4,10,13],[0,1,2,3],[4,5,6,7],
    [8,9,10,11],[12,13,14,15]]

set_option maxRecDepth 8000 in
set_option maxHeartbeats 3000000 in
theorem four_lower : pass 16 four 0 [] 6 = true := by
  decide +kernel

theorem four_cover : opt (family 16 four) = 7 :=
  optimum (L:=[1,4,5,6,7,11,14]) rfl four_lower (by decide +kernel) rfl

set_option maxRecDepth 8000 in
theorem four_example : Example 16 4 20 7 (1/3) four :=
  example_of (by decide) (by decide) rfl (by decide +kernel) (by decide +kernel)
    four_cover (by norm_num) (by norm_num) (by norm_num)

end
end EpsNets3D.Transversals.Hard.Packing
