module

public import EpsNetsAnalysis.Transversals.UniformCover.Limit
public import EpsNetsAnalysis.Transversals.Navigation.Euclid

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

abbrev Target (I : Type) (r : ℕ) := {S : Finset I // 1 ≤ S.card ∧ S.card ≤ r}
abbrev Site (I : Type) (r : ℕ) := I ⊕ Target I r

def Table (I : Type) (r : ℕ) : Site I r → Site I r → Prop
  | .inl _,.inl _ => True
  | .inr _,.inl _ => False
  | .inl i,.inr T => i ∉ T.val
  | .inr A,.inr T => A.val.card=T.val.card

theorem self (i : Site I r) : Table I r i i := by cases i <;> simp [Table]

theorem solvable (I : Type) (r : ℕ) : Solvable (Table I r) := fun i => ⟨i,self _⟩

variable [Fintype I]

theorem integral (c : r < Fintype.card I) : opt (Table I r) = r+1 := by
  obtain ⟨U,_,l⟩ := exists_subset_card_eq (show r+1 ≤ (univ:Finset I).card by rwa [card_univ])
  have h : Cover (Table I r) (U.image Sum.inl) := by
    rintro (i|T)
    · obtain ⟨j,b⟩ := card_pos.mp (show 0 < U.card by omega)
      exact ⟨.inl j,mem_image_of_mem _ b,trivial⟩
    have a : ¬ U ⊆ T.val := fun s => by have := (card_le_card s).trans T.property.2;omega
    obtain ⟨j,b,g⟩ := not_subset.mp a
    exact ⟨.inl j,mem_image_of_mem _ b,g⟩
  refine le_antisymm (h.opt_le.trans (card_image_le.trans l.le)) ?_
  obtain ⟨A,f,g⟩ := (solvable I r).attains
  obtain ⟨i⟩ := Fintype.card_pos_iff.mp (show 0 < Fintype.card I by omega)
  have o : 1 ≤ A.toLeft.card := by
    obtain ⟨j,b,d⟩ := f (.inl i)
    cases j with
    | inl j => exact card_pos.mpr ⟨_,mem_toLeft.mpr b⟩
    | inr j => exact False.elim d
  have sub : Icc A.toLeft.card r ⊆ A.toRight.image (fun T => T.val.card) := by
    intro j e
    obtain ⟨lo,hi⟩ := mem_Icc.mp e
    obtain ⟨V,v,_,d⟩ := exists_subsuperset_card_eq (subset_univ _) lo
      (by rw [card_univ];omega)
    obtain ⟨k,s,t⟩ := f (.inr ⟨V,by omega⟩)
    cases k with
    | inl k => exact False.elim (t (v (mem_toLeft.mpr s)))
    | inr k => exact mem_image.mpr ⟨k,mem_toRight.mpr s,Eq.trans t d⟩
  have j := (card_le_card sub).trans card_image_le
  rw [Nat.card_Icc] at j
  have := card_toLeft_add_card_toRight (u:=A)
  omega

end
end EpsNets3D.Transversals.Tier
