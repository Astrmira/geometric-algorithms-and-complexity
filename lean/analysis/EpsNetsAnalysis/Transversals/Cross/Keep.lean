module

public import EpsNetsAnalysis.Transversals.Cross.Ranks

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


variable {times : I → ℕ} {P : I → Prop} {S : Finset I} {q : ℝ}

theorem few (a : ∀ x ∈ A,times x < D) (b : 0 ≤ w)
    (h : ∀ x ∈ Y,qty A times x ≤ w) (y : Y ⊆ A) : (Y.card:ℝ) ≤ D*w := by
  have t : ∀ x ∈ Y,times x ∈ range D := fun x m => mem_range.mpr (a x (y m))
  have r : (Y.card:ℝ) = ∑ k ∈ range D,∑ _x ∈ Y.filter (fun x => times x=k),(1:ℝ) := by
    rw [sum_fiberwise_of_maps_to t,sum_const,nsmul_eq_mul,mul_one]
  rw [r]
  apply (sum_le_sum (g:=fun _ => w) ?_).trans_eq
  · rw [sum_const,card_range,nsmul_eq_mul]
  intro k _
  rw [sum_const,nsmul_eq_mul,mul_one]
  rcases (Y.filter fun x => times x=k).eq_empty_or_nonempty with u|u
  · simpa only [u,card_empty,Nat.cast_zero] using b
  obtain ⟨x,l⟩ := u
  obtain ⟨m,rfl⟩ := mem_filter.mp l
  apply le_trans _ (h x m)
  apply Nat.cast_le.mpr
  apply card_le_card
  intro j g
  obtain ⟨p,v⟩ := mem_filter.mp g
  exact mem.mpr ⟨y p,v⟩

def kept (A : Finset I) (P : I → Prop) (times : I → ℕ) (w : ℝ) :=
  A.filter fun x => P x ∧ w ≤ qty A times x

theorem kept_in : x ∈ kept A P times w ↔ x ∈ A ∧ P x ∧ w ≤ qty A times x := mem_filter

theorem retain [DecidableEq I] (a : ∀ x ∈ A,times x < D) (b : 0 ≤ w)
    (s : A ⊆ S) (t : A ⊆ X) :
    (A.card:ℝ) ≤ (kept A P times w).card+(S ∩ failSet X P).card+D*w := by
  let Y := A.filter fun x => qty A times x < w
  have u : A ⊆ (kept A P times w ∪ (S ∩ failSet X P)) ∪ Y := by
    intro x m
    by_cases v : qty A times x < w
    · exact mem_union_right _ (mem_filter.mpr ⟨m,v⟩)
    apply mem_union_left
    by_cases g : P x
    · exact mem_union_left _ (kept_in.mpr ⟨m,g,not_lt.mp v⟩)
    exact mem_union_right _ (mem_inter.mpr ⟨s m,failure.mpr ⟨t m,g⟩⟩)
  apply le_trans (Nat.cast_le.mpr ((card_le_card u).trans (card_union_le ..)))
  rw [Nat.cast_add]
  exact add_le_add (by exact_mod_cast card_union_le ..)
    (few a b (fun x r => (mem_filter.mp r).2.le) (filter_subset ..))

end
end EpsNets3D.Transversals.Cross
