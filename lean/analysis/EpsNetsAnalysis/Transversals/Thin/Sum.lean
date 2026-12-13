module

public import EpsNetsAnalysis.Transversals.Thin.Rate

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

def weight (k : ℕ) := 1/((k:ℝ)+1) - 1/((k:ℝ)+2)
def toll (n : ℕ) := 1/(64*(32:ℝ)^n)

theorem weight_le (k : ℕ) : 0 ≤ weight k := by
  exact sub_nonneg.mpr (one_div_le_one_div_of_le (by positivity) (by linarith))

theorem weight_ge (a : 0 < k) : 1/(6*(k:ℝ)^2) ≤ weight k := by
  have s : (1:ℝ) ≤ k := by exact_mod_cast a
  rw [weight,show 1/((k:ℝ)+1)-1/((k:ℝ)+2) = 1/(((k:ℝ)+1)*(k+2)) by field_simp;ring]
  exact one_div_le_one_div_of_le (by positivity) (by nlinarith)

theorem mass_bound (n : ℕ) : ∑ k ∈ range n, weight k ≤ 1 := by
  have w : ∑ k ∈ range n, weight k = 1-1/((n:ℝ)+1) := by
    induction n with
    | zero => simp
    | succ n ih =>
      rw [sum_range_succ,ih,weight,Nat.cast_succ,show (n:ℝ)+1+1=n+2 by ring]
      ring
  rw [w]
  exact sub_le_self _ (by positivity)

theorem log_two_k (a : 0 < k) : log (k:ℝ) ≤ 2*√(k:ℝ) := by
  have t := log_le_sub_one_of_pos (sqrt_pos.mpr (by positivity : (0:ℝ)<k))
  rw [Real.log_sqrt (by positivity)] at t
  linarith

theorem exponential (a : 0 < m) (u : (L:ℝ) ≤ exp m)
    (r : threshold m (n+1) ≤ k) :
    (16*(L:ℝ)*k+2)^9 * ((64*32^n)*(6*(k:ℝ)^2)) ≤ exp (rate n*k) := by
  have w := many a r
  have t := (threshold_pos a _).trans_le r
  have y : (1:ℝ) ≤ k := by exact_mod_cast t
  have v : 1 ≤ exp (m:ℝ) := one_le_exp_iff.mpr (Nat.cast_nonneg _)
  have e : 16*(L:ℝ)*k+2 ≤ 18*exp m*k := by
    linarith only [mul_le_mul_of_nonneg_right u (Nat.cast_nonneg (α:=ℝ) k),
      mul_le_mul_of_nonneg_right v (Nat.cast_nonneg (α:=ℝ) k),y]
  apply le_trans (mul_le_mul_of_nonneg_right (pow_le_pow_left₀ (by positivity) e 9)
    (by positivity : 0 ≤ (64*32^n)*(6*(k:ℝ)^2)))
  apply (log_le_log_iff (by positivity) (exp_pos _)).mp
  rw [log_mul (by positivity) (by positivity),log_pow,
    log_mul (by positivity) (by positivity),log_mul (by positivity) (by positivity),
    log_exp,log_mul (by positivity) (by positivity),log_mul (by positivity) (by positivity),
    log_pow,log_mul (by positivity) (by positivity),log_pow,log_exp]
  push_cast
  linarith only [w,log_two_k t,log_le_sub_one_of_pos (by norm_num : (0:ℝ)<18),
    log_le_sub_one_of_pos (by norm_num : (0:ℝ)<64),log_le_sub_one_of_pos (by norm_num : (0:ℝ)<6),
    mul_le_mul_of_nonneg_left (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<32))
      (Nat.cast_nonneg (α:=ℝ) n),Nat.cast_nonneg (α:=ℝ) n,
    sqrt_nonneg (k:ℝ),Nat.cast_nonneg (α:=ℝ) m]

theorem pay (a : 0 < m) (u : (L:ℝ) ≤ exp m)
    (r : threshold m (n+1) ≤ k) :
    (16*(L:ℝ)*k+2)^9 * exp (-(rate n*k)) ≤ toll n*weight k := by
  have w := (threshold_pos a _).trans_le r
  apply le_trans _ (mul_le_mul_of_nonneg_left (weight_ge w)
    (show 0 ≤ toll n by unfold toll;positivity))
  rw [toll,exp_neg,←div_eq_mul_inv,div_mul_div_comm,one_mul]
  exact (div_le_div_iff₀ (exp_pos _) (by positivity)).mpr
    (by rw [one_mul]; exact exponential a u r)

end
end EpsNets3D.Transversals.Thin
