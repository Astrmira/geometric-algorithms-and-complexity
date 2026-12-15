module

public import EpsNetsAnalysis.Transversals.Budget16.Sampling

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

open Polar16
variable [Fintype I] [Nonempty I] {X : I → Space d} {R : I → J → Prop}

omit [Nonempty I] in
theorem sample_count [Fintype J] [Nonempty J] (p : Solvable R)
    (b : Fintype.card J ≤ n) :
    opt R ≤ ⌈lp R * log (2*n:ℝ)⌉₊ := by
  obtain ⟨a,g,u⟩ := p.optimal
  have e := (Fintype.card_pos (α:=J)).trans_le b
  obtain ⟨x,h⟩ := samples g (zero_lt_one.trans_le g.total) b e
    (show (∑ i,a i)*log (2*n:ℝ) ≤ (⌈lp R * log (2*n:ℝ)⌉₊:ℝ) by rw [u];exact Nat.le_ceil _)
  exact h.opt_le.trans (card_image_le.trans (by rw [card_univ,Fintype.card_fin]))

theorem binary_size (b : 1 ≤ w) : 1+log w ≤ log (2*w)/log 2 := by
  have s := log_nonneg b
  rw [le_div_iff₀ (by linarith [log_floor] : 0 < log 2),log_mul
    (by norm_num) (by linarith : w ≠ 0)]
  linarith only [mul_le_mul_of_nonneg_left (show log 2 ≤ 1 by linarith [log_two_lt_d9]) s]

theorem dimension_bound (p : 0 < d) (b : 1 ≤ w) :
    factor d w ≤ 128*d*(log (2*w)/log 2) := by
  have q : (1:ℝ) ≤ d := by exact_mod_cast p
  have u : 1+log (log (4*w)) ≤ 7/5 + log w := by
    have r := log_le_sub_one_of_pos (log_pos (by linarith : 1 < 4*w))
    have c : log 4 ≤ 7/5 := by
      rw [show (4:ℝ)=2^2 by norm_num,log_pow]
      norm_num
      linarith [log_two_lt_d9]
    rw [log_mul (by norm_num) (by linarith : w ≠ 0)] at r ⊢
    linarith only [c,r]
  apply le_trans _ (mul_le_mul_of_nonneg_left (binary_size b) (by positivity : 0 ≤ 128*(d:ℝ)))
  unfold factor
  linarith only [q,mul_nonneg (Nat.cast_nonneg (α:=ℝ) d) (log_nonneg b),
    mul_le_mul_of_nonneg_left u (Nat.cast_nonneg (α:=ℝ) d)]

theorem by_dimension (p : 0 < d) (v : Valid X) :
    gap (Eucl X) ≤ 128*d*(log (2*lp (Eucl X))/log 2) := by
  have a := v.solvable.one
  by_cases q : 4 ≤ d
  · exact (single q v).trans (dimension_bound p a)
  have g := (volume_kappa d).trans (pow_le_pow_right₀ (by norm_num) (show d ≤ 3 by omega))
  apply v.gap_le.trans
  unfold kappa at g
  have y : 1 ≤ (d:ℝ) := by exact_mod_cast p
  have j : 1 ≤ log (2*lp (Eucl X))/log 2 := le_trans (by linarith [log_nonneg a]) (binary_size a)
  linarith only [g,le_mul_of_one_le_left (zero_le_one.trans j) y,j]

theorem rounding (p : 0 < d) (v : Valid X) (n : ℕ) (m : Fintype.card I ≤ n) :
    opt (Eucl X) ≤ min ⌈lp (Eucl X)*log (2*n:ℝ)⌉₊
      ⌈128*d*lp (Eucl X)*(log (2*lp (Eucl X))/log 2)⌉₊ := by
  refine le_min (sample_count v.solvable m) ?_
  have z := by_dimension p v
  rw [gap,div_le_iff₀ (zero_lt_one.trans_le v.solvable.one),mul_right_comm] at z
  apply Nat.cast_le (α:=ℝ) |>.mp
  exact z.trans (Nat.le_ceil _)

end
end EpsNets3D.Transversals.Budget16
