module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Moment
public import EpsNetsAnalysis.Transversals.Addresses.Cover
public import Mathlib.MeasureTheory.OuterMeasure.BorelCantelli

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

def rate (z : ℕ) := exp (-(1/(512*2^z:ℝ)))

def envelope (z N : ℕ) := (1/4:ℝ)^z * rate z ^ N

theorem env_pos (z N : ℕ) : 0 ≤ envelope z N := by unfold envelope rate; positivity

theorem rate_lt (z : ℕ) : rate z < 1 := exp_lt_one_iff.mpr (by simp)

theorem price (t : ℝ) (v : 0 < t) :
    (1-exp (-(1/t)))⁻¹ ≤ t+1 := by
  have e := add_one_le_exp (1/t)
  have u : 0 < 1-exp (-(1/t)) :=
    sub_pos.mpr (exp_lt_one_iff.mpr (by simp;positivity))
  rw [inv_le_iff_one_le_mul₀ u,exp_neg]
  have a : (t+1)*(exp (1/t))⁻¹ ≤ t := by
    rw [←div_eq_mul_inv,div_le_iff₀ (exp_pos _)]
    have w := mul_le_mul_of_nonneg_left e v.le
    rw [mul_add,mul_one,mul_one_div_cancel v.ne'] at w
    linarith only [w]
  linarith

theorem env_sum (z : ℕ) : Summable (envelope z) :=
  (summable_geometric_of_lt_one (exp_pos _).le (rate_lt z)).mul_left _

theorem env_small (z : ℕ) : ∑' n, envelope z n ≤ 1024 * (1/2:ℝ)^z := by
  unfold envelope
  rw [tsum_mul_left,tsum_geometric_of_lt_one (show 0 ≤ rate z from (exp_pos _).le) (rate_lt z)]
  have e : (1/2:ℝ)^z = (1/4:ℝ)^z * 2^z := by
    rw [←mul_pow]
    norm_num
  rw [e]
  apply (mul_le_mul_of_nonneg_left (price (512*(2:ℝ)^z) (by positivity))
    (show 0 ≤ (1/4:ℝ)^z by positivity)).trans
  linarith only [mul_le_mul_of_nonneg_left (one_le_pow₀ (by norm_num : (1:ℝ) ≤ 2) (n:=z))
    (show 0 ≤ (1/4:ℝ)^z by positivity),mul_nonneg (show 0 ≤ (1/4:ℝ)^z by positivity)
    (show 0 ≤ (2:ℝ)^z by positivity)]

theorem env_total : (∑' N, ∑' z, ENNReal.ofReal (envelope z N)) ≠ ∞ := by
  rw [tsum_comm]
  have s : Summable (fun z => 1024 * (1/2:ℝ)^z) :=
    (summable_geometric_of_lt_one (by norm_num) (by norm_num)).mul_left _
  suffices (∑' z, ∑' N, ENNReal.ofReal (envelope z N)) ≤
      ∑' z, ENNReal.ofReal (1024 * (1/2:ℝ)^z) by
    apply ne_of_lt (lt_of_le_of_lt this ?_)
    rw [←ENNReal.ofReal_tsum_of_nonneg (fun _ => by positivity) s]
    exact ENNReal.ofReal_lt_top
  apply tsum_le_tsum
  intro z
  dsimp only
  rw [←ENNReal.ofReal_tsum_of_nonneg (env_pos z) (env_sum z)]
  exact ENNReal.ofReal_le_ofReal (env_small z)

theorem allowance (h : required z ≤ N) :
    (2:ℝ)^(3*z) * exp (-loss N z) ≤ envelope z N := by
  have a : 8192*((z:ℝ)+1)*2^z ≤ N := by exact_mod_cast h
  have b : (z:ℝ)*5 ≤ (N:ℝ) / (512*2^z) := by
    rw [le_div_iff₀ (by positivity)]
    nlinarith only [a,mul_nonneg (Nat.cast_nonneg (α:=ℝ) z)
      (pow_nonneg (by norm_num : (0:ℝ) ≤ 2) z),pow_nonneg (by norm_num : (0:ℝ) ≤ 2) z]
  have c : (2:ℝ)^(5*z) ≤ exp ((N:ℝ) / (512*2^z)) := by
    have r := pow_le_pow_left₀ (by norm_num : (0:ℝ) ≤ 2)
      (by linarith [add_one_le_exp 1] : (2:ℝ) ≤ exp 1) (5*z)
    rw [←exp_nat_mul] at r
    apply r.trans
    rw [exp_le_exp]
    push_cast
    linarith
  have d : exp (-loss N z) = (exp ((N:ℝ) / (512*2^z)))⁻¹ * rate z ^ N := by
    rw [rate,←exp_nat_mul,←exp_neg,←exp_add]
    congr 1
    unfold loss
    ring
  rw [envelope,d,←mul_assoc]
  apply mul_le_mul_of_nonneg_right _ (pow_nonneg (exp_pos _).le _)
  rw [inv_eq_one_div]
  refine (mul_le_mul_of_nonneg_left (one_div_le_one_div_of_le (by positivity) c)
    (show 0 ≤ (2:ℝ)^(3*z) by positivity)).trans_eq ?_
  rw [pow_mul,pow_mul,one_div,←inv_pow,←mul_pow]
  norm_num

end
end EpsNets3D.Transversals.DigitalLaw
