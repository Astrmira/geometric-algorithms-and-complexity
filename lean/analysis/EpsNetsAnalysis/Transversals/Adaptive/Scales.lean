module

public import EpsNetsAnalysis.Transversals.TimeGrid.Budget
public import Mathlib.Analysis.Complex.ExponentialBounds

@[expose] public section

namespace EpsNets3D.Transversals.Adaptive
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β γ : Type} {i j n d p D L : ℕ} {q h w C B M x y u K : ℝ}
  {X : Finset I} {A : Finset ℕ} {Y : ℕ → Finset J} {S : J → Finset I}


theorem geometric (k : ℕ) : (∑ i ∈ range (k+1),(2:ℝ)^i) ≤ 2*2^k := by
  induction k with
  | zero => norm_num
  | succ k ih =>
    rw [sum_range_succ,pow_succ]
    linarith

theorem early (u : ∀ i ∈ A,(2:ℝ)^i*w ≤ x) (p : 0 ≤ w) (e : 0 ≤ x) :
    (∑ i ∈ A,(2:ℝ)^i*w) ≤ 2*x := by
  rcases A.eq_empty_or_nonempty with t|t
  · rw [t,sum_empty];positivity
  let m := A.max' t
  have v : A ⊆ range (m+1) := fun i b => mem_range.mpr (Nat.lt_succ_of_le (A.le_max' i b))
  rw [←sum_mul]
  have h := (sum_le_sum_of_subset_of_nonneg (f:=fun i => (2:ℝ)^i) v
    fun _ _ _ => by positivity).trans (geometric m)
  exact (mul_le_mul_of_nonneg_right h p).trans (by rw [mul_assoc];gcongr;exact u _ (A.max'_mem t))

theorem middle (a : 1 ≤ q) (b : 1 ≤ w)
    (p : ∀ i ∈ A,x < (2:ℝ)^i*w ∧ (2:ℝ)^i ≤ q*x) :
    (A.card:ℝ) ≤ 1+2*log (q*w) := by
  rcases A.eq_empty_or_nonempty with t|t
  · rw [t,card_empty,Nat.cast_zero]
    linarith [log_nonneg (one_le_mul_of_one_le_of_one_le a b)]
  let l := A.min' t
  let r := A.max' t
  have u : A ⊆ Icc l r := fun i m => mem_Icc.mpr ⟨A.min'_le i m,A.le_max' i m⟩
  have g : l ≤ r := A.min'_le _ (A.max'_mem t)
  have c : (A.card:ℝ) ≤ (r:ℝ)+1-l := by
    have v := card_le_card u
    rw [Nat.card_Icc] at v
    have z := Nat.cast_le (α:=ℝ) |>.mpr v
    rw [Nat.cast_sub (show l ≤ r+1 by omega)] at z
    simpa using z
  have h : (2:ℝ)^r ≤ q*w*2^l := by
    apply (p _ (A.max'_mem t)).2.trans
    rw [mul_assoc,mul_comm w]
    exact mul_le_mul_of_nonneg_left (p _ (A.min'_mem t)).1.le (by linarith)
  have q₀ : 0 < q := by linarith
  have w₀ : 0 < w := by linarith
  have s := log_le_log (by positivity) h
  rw [log_mul (by positivity) (by positivity),log_pow,log_pow] at s
  linarith only [s,c,mul_le_mul_of_nonneg_left (show 1 ≤ 2*log 2 by linarith [log_two_gt_d9])
    (sub_nonneg.mpr (Nat.cast_le.mpr g : (l:ℝ) ≤ r))]

end
end EpsNets3D.Transversals.Adaptive
