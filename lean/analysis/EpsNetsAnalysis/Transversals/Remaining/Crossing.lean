module

public import EpsNetsAnalysis.Transversals.Remaining.Disperser

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {t : ℕ}

def reverse (F : Table I) : Table I := fun k => (F k).symm

def Cross (F : Table I) (t : ℕ) :=
  ∀ U V : Finset I, t ≤ U.card → 24*t ≤ V.card → ∃ k, ∃ x ∈ U, F k x ∈ V

theorem cross_of_good (n : Fintype.card I = 50*t) {F : Table I} (ok : F ∉ bad I t) :
    Cross F t := by
  intro U V hu hv
  obtain ⟨A,_,sub,a⟩ := exists_subsuperset_card_eq (empty_subset U) (by simp) hu
  have small : (Vᶜ).card ≤ 26*t := by rw [card_compl]; omega
  obtain ⟨W,v,_,w⟩ := exists_subsuperset_card_eq (subset_univ Vᶜ) small
    (by rw [card_univ]; omega)
  by_contra! h
  have e : (A,W) ∈ events I t :=
    mem_product.mpr ⟨mem_powersetCard.mpr ⟨subset_univ _,a⟩,
      mem_powersetCard.mpr ⟨subset_univ _,w⟩⟩
  exact ok (mem_biUnion.mpr ⟨_,e,all_miss A W F fun k x m => v (mem_compl.mpr (h k x (sub m)))⟩)

theorem tables (n : Fintype.card I = 50*t) (ht : 0 < t) :
    ∃ F : Table I, Cross F t ∧ Cross (reverse F) t := by
  have few : (bad I t ∪ (bad I t).image reverse).card < (univ : Finset (Table I)).card := by
    rw [card_univ]
    apply lt_of_le_of_lt (card_union_le ..)
    have c := minority n ht
    have d : ((bad I t).image reverse).card ≤ (bad I t).card := card_image_le
    omega
  obtain ⟨F,_,h⟩ := exists_mem_notMem_of_card_lt_card few
  refine ⟨F,cross_of_good n (fun m => h (mem_union_left _ m)),cross_of_good n ?_⟩
  intro a
  exact h (mem_union_right _ (mem_image.mpr ⟨reverse F,a,rfl⟩))

end
end EpsNets3D.Transversals.CheckRows
