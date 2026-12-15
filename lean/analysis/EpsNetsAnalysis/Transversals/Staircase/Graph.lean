module

public import EpsNetsAnalysis.Transversals.Staircase.Payment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {I J : Type} [Fintype J] {P S : Finset I} {Q : Set (Finset I)} {L C : ℕ}

-- 图用有向点对表示，同一条边在两个方向各计一次。
def coedges (P : Finset I) (Q : Set (Finset I)) (L : ℕ) :=
  (P ×ˢ P).filter fun e => e.1 ≠ e.2 ∧
    ∃ A ∈ Q, (A ∩ P).card ≤ L ∧ e.1 ∈ A ∧ e.2 ∈ A

theorem keep_edge {e : I × I} (h : e ∈ coedges P Q L) (hs : S ⊆ P)
    (hx : e.1 ∈ S) (hy : e.2 ∈ S) : e ∈ coedges S Q L := by
  obtain ⟨_,hd,A,hA,hc,hu,hv⟩ := mem_filter.mp h
  exact mem_filter.mpr ⟨mem_product.mpr ⟨hx,hy⟩,hd,A,hA,
    (card_le_card (inter_subset_inter (by exact Subset.rfl) hs)).trans hc,hu,hv⟩

def box (P : Finset I) (color : I → J) (j : J) := P.filter (fun i => color i = j)

theorem total_boxes (P : Finset I) (color : I → J) :
    ∑ j, (box P color j).card = P.card := by
  simpa [box] using sum_card_fiberwise_eq_card_filter P univ color

-- 每个局部投影只控制两个盒子的并。总费用只出现一次盒子总数。
theorem paired_count (color : I → J)
    (h : ∀ a b, (coedges (box P color a ∪ box P color b) Q L).card ≤
      C * (box P color a ∪ box P color b).card) :
    (coedges P Q L).card ≤ 2*C*Fintype.card J*P.card := by
  let G (a b : J) := coedges (box P color a ∪ box P color b) Q L
  have he : coedges P Q L ⊆ univ.biUnion (fun a => univ.biUnion (G a)) := by
    intro e he
    obtain ⟨hx,hy⟩ := mem_product.mp (mem_filter.mp he).1
    refine mem_biUnion.mpr ⟨color e.1,mem_univ _,mem_biUnion.mpr ⟨color e.2,mem_univ _,?_⟩⟩
    exact keep_edge he (union_subset (filter_subset _ _) (filter_subset _ _))
      (mem_union_left _ (mem_filter.mpr ⟨hx,rfl⟩)) (mem_union_right _ (mem_filter.mpr ⟨hy,rfl⟩))
  calc
    _ ≤ ∑ a : J, (univ.biUnion (G a)).card :=
      (card_le_card he).trans card_biUnion_le
    _ ≤ ∑ a : J, ∑ b : J, C*((box P color a).card + (box P color b).card) := by
      refine sum_le_sum fun a _ => card_biUnion_le.trans (sum_le_sum (fun b _ => ?_))
      exact (h a b).trans (Nat.mul_le_mul_left C (card_union_le _ _))
    _ = _ := by
      simp only [← mul_sum,sum_add_distrib,total_boxes,sum_const,card_univ,smul_eq_mul]
      ring

end
end EpsNets3D.Transversals.Staircase
