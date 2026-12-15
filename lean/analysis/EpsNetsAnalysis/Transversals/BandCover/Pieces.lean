module

public import EpsNetsAnalysis.Transversals.BandCover.Costs

@[expose] public section

namespace EpsNets3D.Transversals.BandCover
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β : Type} {S : J → Finset I} {A Y : Finset J}
  {X : Finset I} {i j n k s r N L D : ℕ} {M C w h q : ℝ}

variable {X₀ : J → Finset I} {Z : Finset α} {Y₁ : ℕ → Finset J}
  {Q : α → J → Finset I} {B : α → ℝ}


def heavy (Y₁ : ℕ → Finset J) (X₀ : J → Finset I) (w : ℝ) (i : ℕ) :=
  (Y₁ i).filter fun j => 2^i/w ≤ (X₀ j).card

theorem meets {j : J} : j ∈ heavy Y₁ X₀ w i ↔ j ∈ Y₁ i ∧ 2^i/w ≤ (X₀ j).card :=
  mem_filter

theorem pigeonhole {f : α → Finset I} {r : ℝ}
    (a : (Z.card:ℝ) ≤ w) (p : 0 < r) (d : 0 < q) (v : 0 < w)
    (g : r/q ≤ (X.card:ℝ)) (t : (X.card:ℝ) ≤ ∑ z ∈ Z,((f z).card:ℝ)) :
    ∃ z ∈ Z,r/(q*w) ≤ (f z).card := by
  have y := g.trans t
  have e : Z.Nonempty := by
    by_contra! m
    rw [m,sum_empty] at y
    exact (div_pos p d).not_ge y
  by_contra! l
  have h := y.trans_lt (sum_lt_sum_of_nonempty e l)
  rw [sum_const,nsmul_eq_mul] at h
  have u := (mul_le_mul_of_nonneg_right a (by positivity : (0:ℝ) ≤ r/(q*w)))
  rw [← div_div,mul_div_cancel₀ _ v.ne'] at u
  rw [div_div] at u
  exact h.not_ge u

theorem components [DecidableEq J] [DecidableEq α]
    (a : (Z.card:ℝ) ≤ w) (p : 0 < q) (d : 0 < w)
    (g : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/q ≤ (X₀ j).card)
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,((X₀ j).card:ℝ) ≤ ∑ z ∈ Z,((Q z j).card:ℝ))
    (v : ∀ z ∈ Z,Budget S (heavy Y₁ (Q z) (q*w)) L M (B z)) :
    Budget S Y₁ L M (∑ z ∈ Z,B z) := by
  apply (Budget.collect Z _ B v).mono _ le_rfl
  intro i m j h
  obtain ⟨z,b,c⟩ := pigeonhole (f:=fun z => Q z j) a (by positivity) p d (g i m j h) (t i m j h)
  exact mem_biUnion.mpr ⟨z,b,meets.mpr ⟨h,c⟩⟩

theorem split [DecidableEq I] [DecidableEq J] [DecidableEq α]
    (a : (Z.card:ℝ) ≤ w) (p : 0 < q) (d : 0 < w)
    (g : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/q ≤ (X₀ j).card)
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,∀ x ∈ X₀ j,∃ z ∈ Z,x ∈ Q z j)
    (v : ∀ z ∈ Z,Budget S (heavy Y₁ (Q z) (q*w)) L M (B z)) :
    Budget S Y₁ L M (∑ z ∈ Z,B z) := by
  apply components a p d g _ v
  intro i m j h
  have b : X₀ j ⊆ Z.biUnion (fun z => Q z j) := fun x u => mem_biUnion.mpr (t i m j h x u)
  rw [←Nat.cast_sum]
  exact Nat.cast_le.mpr ((card_le_card b).trans (card_biUnion_le ..))

end
end EpsNets3D.Transversals.BandCover
