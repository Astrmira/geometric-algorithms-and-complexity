module

public import EpsNetsAnalysis.Transversals.Proof19.DrawRatios

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

open Real

theorem exp_neg_one : exp (-1) ≤ 1/2 := by
  rw [exp_neg,inv_eq_one_div]
  exact one_div_le_one_div_of_le (by norm_num) (by linarith [add_one_le_exp 1])

theorem upper_exp : exp 1 ≤ 4 := by
  have h : exp (1/2) ≤ 2 := by
    have u := add_one_le_exp (-(1/2))
    rw [exp_neg] at u
    have v : exp (1/2) ≤ ((1/2:ℝ))⁻¹ := (le_inv_comm₀ (exp_pos _) (by norm_num)).mpr (by linarith)
    simpa using v
  rw [show (1:ℝ)=1/2+1/2 by norm_num,exp_add]
  nlinarith [exp_pos (1/2)]

theorem choose_le (n : ℕ) (g : 0 < j) :
    (n.choose j:ℝ) ≤ (4*n/(j:ℝ))^j := by
  have h : (0:ℝ) < j := by exact_mod_cast g
  have t : (j:ℝ)^j/j.factorial ≤ (4:ℝ)^j := calc
    _ ≤ exp (j:ℝ) := pow_div_factorial_le_exp _ h.le _
    _ = exp 1 ^ j := by rw [←exp_nat_mul,mul_one]
    _ ≤ _ := pow_le_pow_left₀ (exp_pos _).le upper_exp _
  refine (Nat.choose_le_pow_div j n).trans ?_
  rw [div_pow, mul_pow]
  apply (le_div_iff₀ (pow_pos h j)).mpr
  calc
    _ = ((j:ℝ)^j/j.factorial) * (n:ℝ)^j := by ring
    _ ≤ _ := mul_le_mul_of_nonneg_right t (by positivity)

theorem small_power {p : ℝ} (g : 0 ≤ p) {b : ℕ} (h : 1/(b:ℝ) ≤ 1-p)
    (u : 0 < b) (n : ℕ) :
    p^(4*b*n) ≤ (1/2:ℝ)^(4*n) := by
  have z : (0:ℝ) < b := by exact_mod_cast u
  have a : p ≤ exp (-(1/(b:ℝ))) := by linarith [add_one_le_exp (-(1/(b:ℝ)))]
  refine (pow_le_pow_left₀ g a _).trans ?_
  rw [←exp_nat_mul]
  have k : ((4*b*n:ℕ):ℝ)*(-(1/(b:ℝ))) = ((4*n:ℕ):ℝ)*(-1) := by
    push_cast;field_simp
  rw [k,exp_nat_mul];exact pow_le_pow_left₀ (exp_pos _).le exp_neg_one _

end
end EpsNets3D.Transversals.Hard.Sample
