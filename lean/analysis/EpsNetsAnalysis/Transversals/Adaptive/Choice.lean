module

public import EpsNetsAnalysis.Transversals.Adaptive.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Adaptive
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β γ : Type} {i j n d p D L : ℕ} {q h w C B M x y u K : ℝ}
  {X : Finset I} {A : Finset ℕ} {Y : ℕ → Finset J} {S : J → Finset I}


variable [DecidableEq α] {U : Finset J} {T : Finset I} {f : I → α} {r : J → α}

def bucket (T : Finset I) (f : I → α) (a : α) := T.filter fun x => f x=a

theorem large (t : T.Nonempty) (p : 0 ≤ w)
    (v : ∀ j ∈ U,(T.card:ℝ) ≤ w*(bucket T f (r j)).card) :
    ((U.image r).card:ℝ) ≤ w := by
  have m (a) (b : a ∈ U.image r) : (T.card:ℝ) ≤ w*(bucket T f a).card := by
    obtain ⟨j,c,rfl⟩ := mem_image.mp b
    exact v j c
  have y : U.image r ⊆ T.image f := by
    intro a h
    have e : 0 < w*(bucket T f a).card :=
      lt_of_lt_of_le (Nat.cast_pos.mpr (card_pos.mpr t)) (m a h)
    have z : 0 < ((bucket T f a).card:ℝ) := pos_of_mul_pos_right e p
    obtain ⟨x,c⟩ := card_pos.mp (Nat.cast_pos.mp z)
    exact mem_image.mpr ⟨x,mem_filter.mp c⟩
  have l := (sum_le_sum m).trans (sum_le_sum_of_subset_of_nonneg y fun _ _ _ =>
    mul_nonneg p (Nat.cast_nonneg _))
  have h : ∑ a ∈ T.image f,((bucket T f a).card:ℝ) = T.card := by
    have g := sum_fiberwise_of_maps_to (show ∀ x ∈ T,f x ∈ T.image f from
      fun _ h => mem_image_of_mem _ h) (fun _ => (1:ℝ))
    simpa only [bucket,sum_const,nsmul_eq_mul,mul_one] using g
  rw [sum_const,nsmul_eq_mul,←mul_sum,h] at l
  exact (mul_le_mul_iff_left₀ (Nat.cast_pos.mpr (card_pos.mpr t) : (0:ℝ) < T.card)).mp l

theorem cheap (t : T.Nonempty) (p : 0 ≤ w)
    (v : ∀ j ∈ U,(T.card:ℝ) ≤ w*(bucket T f (r j)).card)
    (Z : α → Finset I) (score : α → I → ℝ)
    (h : ∀ j ∈ U,∃ x ∈ Z (r j),∀ y ∈ Z (r j),
      score (r j) y ≤ score (r j) x → y ∈ S j) :
    Hits S U w := by
  let A := U.image r
  have b (a : A) : (Z a).Nonempty := by
    obtain ⟨j,m,e⟩ := mem_image.mp a.property
    obtain ⟨x,v,_⟩ := h j m
    exact ⟨x,e ▸ v⟩
  choose g l u using fun a : A => exists_min_image (Z a) (score a) (b a)
  refine ⟨univ.image g,?_,?_⟩
  · apply le_trans (Nat.cast_le.mpr card_image_le)
    rw [card_univ,Fintype.card_coe]
    exact large t p v
  intro j m
  let a : A := ⟨r j,mem_image_of_mem _ m⟩
  obtain ⟨x,v,h⟩ := h j m
  exact ⟨g a,mem_image_of_mem _ (mem_univ _),h _ (l a) (u a x v)⟩

end
end EpsNets3D.Transversals.Adaptive
