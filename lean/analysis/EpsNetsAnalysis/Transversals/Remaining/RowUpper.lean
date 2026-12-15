module

public import EpsNetsAnalysis.Transversals.Remaining.Comparisons
public import EpsNetsAnalysis.Transversals.NetGraph.Decision

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

variable {R n k h : ℕ} {J T : Type} [Fintype J] [Fintype T] (L : Layout R n k h J T)

def metricZ {I D : Type} [Fintype D] (P : I → Vec D) (i j : I) : ℝ := diff (P i) (P j)

theorem less {I D : Type} [Fintype D] {P : I → Vec D} {i j u v : I} :
    metricZ P i j < metricZ P u v ↔ diff (P i) (P j) < diff (P u) (P v) :=
  Int.cast_lt

theorem Layout.root_upper (q : 0 < k) (p : L.input.clique) (i : Fin R) :
    SingleYes (metricZ L.place) (.inl i) ((adj i).card+k) := by
  obtain ⟨S,b,w⟩ := Input.from_clique q p
  let A : Finset (Sites R n k T) := (adj i).image Sum.inl
  let B : Finset (Sites R n k T) := S.image fun u => .inr (.inl u)
  have left (j) (m : j ∈ adj i) : Sum.inl j ∈ A ∪ B :=
    mem_union_left _ (mem_image_of_mem _ m)
  have right (u) (m : u ∈ S) : Sum.inr (.inl u) ∈ A ∪ B :=
    mem_union_right _ (mem_image_of_mem _ m)
  refine ⟨A ∪ B,⟨?_,?_⟩,(card_union_le A B).trans (Nat.add_le_add card_image_le
    (card_image_le.trans b))⟩
  · have ni : i ∉ adj i := fun z => different z rfl
    simp [A,B,ni]
  rintro (j|v|⟨t,j,z⟩) ne
  · obtain ⟨u,m,c⟩ := closer (show j ≠ i by intro e;exact ne (congrArg Sum.inl e))
    exact ⟨_,left _ m,less.mpr (L.ordered u j i c)⟩
  · obtain ⟨u,m,_⟩ := w (.inl ⟨0,q⟩)
    exact ⟨_,right _ m,less.mpr (L.good_step _ _ _ (vertex_gain L.input h u v))⟩
  obtain ⟨u,m,c⟩ := w t
  exact ⟨_,right _ m,less.mpr (L.good_step _ _ _ (meets _ _ u t j c))⟩

theorem Layout.core_upper (i : Fin R) (v : Core n k T) :
    SingleYes (metricZ L.place) (.inr v) (Fintype.card (Core n k T)) := by
  let B : Finset (Sites R n k T) := (univ.erase v).image Sum.inr
  have a : B.card ≤ (univ.erase v).card := card_image_le
  have b := card_erase_add_one (mem_univ v)
  rw [card_univ] at b
  refine ⟨insert (.inl i) B,⟨?_,?_⟩,?_⟩
  · simp [B]
  · rintro (j|u) e
    · exact ⟨_,mem_insert_self _ _,less.mpr (L.beyond i j v)⟩
    have m : u ∈ univ.erase v := mem_erase.mpr ⟨fun eq => e (congrArg Sum.inr eq),mem_univ _⟩
    refine ⟨.inr u,mem_insert_of_mem (mem_image_of_mem _ m),less.mpr ?_⟩
    rw [diff_zero]
    exact diff_pos ((untie_injective L.raw).ne (Ne.symm e))
  exact (card_insert_le _ _).trans (by omega)

end
end EpsNets3D.Transversals.Parametric
