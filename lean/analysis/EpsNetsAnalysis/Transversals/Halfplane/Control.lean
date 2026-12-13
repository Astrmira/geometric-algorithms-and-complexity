module

public import EpsNetsAnalysis.Transversals.Halfplane.Count
public import EpsNetsAnalysis.Transversals.Halfplane.Broad

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

open Nav
variable [Fintype I] {p : I → H} {w : I → ℝ}

omit [FiniteDimensional ℝ H] in
theorem choose_broad (p : I → H) (F : J → Half H) (z : Solvable (col p F)) :
    ∃ A, Broad F (univ.image p) A ∧ A.card = opt (col p F) ∧
      ∃ f : A → J, ∀ i, Private A i.val (F (f i)) := by
  obtain ⟨S,h,e⟩ := z.attains
  obtain ⟨A,b,t⟩ := broadest (to_stab h) (image_subset_image (subset_univ _))
  have k := le_antisymm (t.trans (card_image_le.trans e.le)) (stab_le b.1 b.2.1)
  have m : ∀ T ⊆ A, Stab F T → A.card ≤ T.card := fun T a g =>
    k.le.trans (stab_le (a.trans b.1) g)
  choose f v using fun i : A => b.2.1.essential m i.val i.property
  exact ⟨A,b,k,f,v⟩

def countAt (F : J → Half H) (f : A → J) (q : H) :=
  (univ.filter fun i : A => q ∈ inside (F (f i))).card

theorem Broad.at_most_two (d : finrank ℝ H ≤ 2) (b : Broad F (univ.image p) A)
    (l : 4 ≤ A.card) {f : A → J} (v : ∀ i, Private A i.val (F (f i))) (i : I) :
    countAt F f (p i) ≤ 2 := by
  by_contra! a
  unfold countAt at a
  obtain ⟨T,s,t⟩ := exists_subset_card_eq (Nat.succ_le_of_lt a)
  let B := T.image Subtype.val
  have c : B.card = 3 := (card_image_of_injective _ Subtype.val_injective).trans t
  have u : B ⊆ A := image_subset_iff.mpr fun j _ => j.property
  apply b.no_triple d l (mem_image_of_mem _ (mem_univ i)) u c
  intro x h
  obtain ⟨j,z,rfl⟩ := mem_image.mp h
  exact ⟨_,v j,(mem_filter.mp (s z)).2⟩

omit [FiniteDimensional ℝ H] in
theorem chosen_one {f : A → J} (v : ∀ i, Private A i.val (F (f i))) (g : q ∈ A) :
    countAt F f q ≤ 1 := by
  apply card_le_one.mpr
  intro i u j t
  exact Subtype.ext (((v i).2 q g (mem_filter.mp u).2).symm.trans ((v j).2 q g (mem_filter.mp t).2))

end
end EpsNets3D.Transversals.Flat
