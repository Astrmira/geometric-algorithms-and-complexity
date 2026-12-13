module

public import EpsNetsAnalysis.Transversals.Nodes.Base
public import Mathlib.Analysis.Complex.ExponentialBounds

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem recip (z : 0 < m) (b : ℕ) :
    ∑ i ∈ Icc m b,1/(i:ℝ)^2 ≤ 2/(m:ℝ) := by
  rcases lt_or_ge b m with e|e
  · rw [Icc_eq_empty_of_lt e,sum_empty];positivity
  suffices ∑ i ∈ Icc m b,1/(i:ℝ)^2 ≤ 2/(m:ℝ)-2/((b:ℝ)+1) from
    this.trans (sub_le_self _ (by positivity))
  have t (i : ℕ) (v : 0 < i) : 1/(i:ℝ)^2 ≤ 2/(i:ℝ)-2/((i:ℝ)+1) := by
    have y : (1:ℝ) ≤ i := by exact_mod_cast v
    field_simp;linarith
  induction b,e using Nat.le_induction with
  | base => simpa using t m z
  | succ i v ih =>
    rw [sum_Icc_succ_top (by omega)]
    have l := t (i+1) (by omega)
    push_cast at *
    linarith

theorem m_pow (n : ℕ) :
    (n:ℝ)^n / n.factorial ≤ 3^n := by
  refine (Real.pow_div_factorial_le_exp n (by positivity) n).trans ?_
  rw [←mul_one (n:ℝ),Real.exp_nat_mul]
  exact pow_le_pow_left₀ (Real.exp_pos 1).le (by linarith [Real.exp_one_lt_d9]) _

theorem factorial_ratio (v : 0 < m) (j : ℕ) :
    (j:ℝ)^m / m.factorial ≤ (3*j/(m:ℝ))^m := by
  have h := mul_le_mul_of_nonneg_left (m_pow m) (show 0 ≤ (j:ℝ)^m by positivity)
  rw [div_pow,mul_pow]
  apply (le_div_iff₀ (by positivity : 0 < (m:ℝ)^m)).mpr
  convert h using 1 <;> ring

theorem fact_prod (m : ℕ) : (∏ i ∈ Icc 1 m,(i:ℝ)) = m.factorial := by
  induction m with
  | zero => simp
  | succ n ih =>
    rw [prod_Icc_succ_top (by omega),ih,Nat.factorial_succ,Nat.cast_mul,mul_comm]

theorem powers (v : 0 < m) (j : ℕ) :
    (∏ i ∈ Icc 1 m,((j:ℝ)/i)^2) ≤ (3*j/(m:ℝ))^(2*m) := by
  rw [prod_pow,prod_div_distrib,prod_const,Nat.card_Icc,fact_prod,
    show m+1-1=m by omega,mul_comm 2 m,pow_mul]
  exact pow_le_pow_left₀ (by positivity) (factorial_ratio v j) _

end
end EpsNets3D.Transversals.Rank
