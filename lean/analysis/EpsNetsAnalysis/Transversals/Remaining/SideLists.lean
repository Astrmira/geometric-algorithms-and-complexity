module

public import EpsNetsAnalysis.Transversals.Remaining.RowUpper

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

variable {R n k h : ℕ} {J T : Type} [Fintype J] [Fintype T] (L : Layout R n k h J T)
variable {S : Finset (Sites R n k T)} {i : Fin R}

theorem Layout.side (r : Row (metricZ L.place) (.inl i) S) (j : Fin R) (m : j ∈ adj i) :
    ∃ u, Sum.inl u ∈ S ∧ delta u j ≤ 1 := by
  obtain ⟨u,t,w⟩ := r.2 (.inl j) (by simpa using (different m).symm)
  have a := less.mp w
  rcases u with u|v
  · refine ⟨u,t,?_⟩
    by_contra! z
    exact (L.ordered i j u ((adj_iff.mp m).trans_lt z)).asymm a
  exact ((L.beyond i j v).asymm a).elim

theorem Layout.sides (r : Row (metricZ L.place) (.inl i) S) :
    ∃ A ⊆ S, A.card = (adj i).card ∧
    ∀ x ∈ A, ∃ u, x = Sum.inl u ∧ delta i u ≤ 2 := by
  have w (j : ↥(adj i)) := L.side r j.val j.property
  choose v mv dv using w
  let g : ↥(adj i) → Sites R n k T := fun j => .inl (v j)
  have inj : Function.Injective g := by
    intro j z e
    have y : v j = v z := Sum.inl.inj e
    have ne : v j ≠ i := by intro eq;exact r.1 (eq ▸ mv j)
    apply Subtype.ext
    apply separate_sides j.property z.property ne (dv j)
    rw [show v j = v z from y]
    exact dv z
  refine ⟨univ.image g,?_,?_,?_⟩
  · intro x m; obtain ⟨j,_,rfl⟩ := mem_image.mp m
    exact mv j
  · rw [card_image_of_injective _ inj,card_univ,Fintype.card_coe]
  intro x m; obtain ⟨j,_,rfl⟩ := mem_image.mp m
  exact ⟨_,rfl,within_two j.property (dv j)⟩

end
end EpsNets3D.Transversals.Parametric
