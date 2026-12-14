module

public import EpsNetsAnalysis.Transversals.Remaining.Traces

@[expose] public section
namespace EpsNets3D.Transversals.Packed
open FiniteBallTables Finset RadonGrid

-- 先沿第一条带的 x 坐标、再沿第二条带的 y 坐标排序，点集不变。
def order : List ℕ := [27, 0, 54, 36, 9, 18, 45, 30, 3, 39, 12, 57, 21, 48, 33, 6, 42, 15, 60, 51, 24, 10, 37, 73, 28, 1, 64, 46, 19, 40, 13, 76, 31, 4, 67, 22, 49, 43, 79, 16, 34, 7, 70, 25, 52, 56, 38, 11, 74, 2, 29, 65, 47, 20, 41, 14, 77, 5, 32, 68, 23, 50, 44, 17, 35, 8, 71, 80, 26, 53, 109, 82, 81, 108, 55, 83, 110, 112, 85, 59, 111, 84, 58, 86, 113, 115, 62, 88, 87, 114, 61, 89, 116, 117, 90, 91, 118, 63, 119, 92, 120, 93, 94, 121, 66, 122, 95, 123, 96, 97, 124, 69, 98, 125, 99, 126, 100, 127, 72, 128, 101, 102, 129, 103, 130, 75, 104, 131, 132, 105, 106, 133, 78, 134, 107]
def band : List IntPt3 := order.map (getPt3D grid)

set_option maxHeartbeats 4000000 in
private theorem ok : band.Nodup ∧ band.length = 135 ∧
    band.all (fun p => decide (smallPoint p) && grid.contains p) = true := by
  decide +kernel

theorem clean : Clean band := by
  refine ⟨ok.1,ok.2.1,fun p m => ?_⟩
  exact of_decide_eq_true (Bool.and_eq_true_iff.mp (List.all_eq_true.mp ok.2.2 p m)).1

theorem same : sites band = sites grid := by
  apply eq_of_subset_of_card_le
  · intro p m
    obtain ⟨q,mq,rfl⟩ := mem_image.mp m
    have s := List.all_eq_true.mp ok.2.2 q (List.mem_toFinset.mp mq)
    exact mem_image.mpr ⟨_,List.mem_toFinset.mpr
      (List.contains_iff_mem.mp (Bool.and_eq_true_iff.mp s).2),rfl⟩
  · rw [RadonGrid.card,card_sites ok.1,ok.2.1]

end EpsNets3D.Transversals.Packed
