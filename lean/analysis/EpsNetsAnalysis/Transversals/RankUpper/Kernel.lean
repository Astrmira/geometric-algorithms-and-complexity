module

public import EpsNetsAnalysis.Transversals.Rank.Lagrange
public import Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

/-- 归一化的第二类 Chebyshev 多项式，按 z/n 向中心收缩。 -/
def kernel (n m : ℕ) := C (m:ℝ)⁻¹ * (Chebyshev.U ℝ ((m:ℤ)-1)).comp
  (C (1:ℝ)-C (n:ℝ)⁻¹ * Polynomial.X)

theorem kernel_zero (n : ℕ) (p : 0 < m) : (kernel n m).eval 0 = 1 := by
  simp only [kernel,eval_mul,eval_C,eval_comp,eval_sub,eval_X,mul_zero,sub_zero,
    Chebyshev.U_eval_one]
  push_cast
  rw [sub_add_cancel,inv_mul_cancel₀ (by positivity)]

theorem kernel_deg (n m : ℕ) : (kernel n m).natDegree ≤ m := by
  apply (natDegree_C_mul_le ..).trans
  rw [natDegree_comp,Chebyshev.natDegree_U,sub_add_cancel]
  have l := natDegree_sub_le (C (1:ℝ)) (C (n:ℝ)⁻¹ * Polynomial.X)
  have g := natDegree_C_mul_le (n:ℝ)⁻¹ (Polynomial.X : Polynomial ℝ)
  rw [natDegree_X] at g
  rw [natDegree_C] at l
  exact (Nat.mul_le_mul (show ((m:ℤ).natAbs-1 ≤ m) by omega) (show _ ≤ 1 by omega)).trans (by simp)

theorem sin_multiple (m : ℕ) (x : ℝ) : |Real.sin (m*x)| ≤ m*|Real.sin x| := by
  induction m with
  | zero => simp
  | succ m ih =>
    rw [Nat.cast_succ,add_mul,one_mul,Real.sin_add,add_mul,one_mul]
    apply (abs_add_le ..).trans
    rw [abs_mul,abs_mul]
    exact add_le_add ((mul_le_of_le_one_right (abs_nonneg _) (Real.abs_cos_le_one _)).trans ih)
      (mul_le_of_le_one_left (abs_nonneg _) (Real.abs_cos_le_one _))

theorem kernel_eq (p : 0 < m) {θ : ℝ} (g : Real.cos θ = 1-z/n) :
    (kernel n m).eval z * (m*Real.sin θ) = Real.sin (m*θ) := by
  have h := Chebyshev.U_real_cos θ ((m:ℤ)-1)
  push_cast at h
  rw [sub_add_cancel] at h
  rw [kernel,eval_mul,eval_C,eval_comp,eval_sub,eval_C,eval_mul,eval_C,eval_X,
    ←div_eq_inv_mul z (n:ℝ),←g,←h]
  field_simp

theorem kernel_bounds (p : 0 < m) (l : 0 < z) (v : z ≤ n) :
    ((kernel n m).eval z)^2 ≤ 1 ∧
      ((kernel n m).eval z)^2 * ((m:ℝ)^2*z) ≤ n := by
  have N := l.trans_le v
  have t : z/n ≤ 1 := (div_le_one N).mpr v
  have b : 0 < z/n := by positivity
  let θ := Real.arccos (1-z/n)
  have g : Real.cos θ=1-z/n := Real.cos_arccos (by linarith) (by linarith)
  have q : z/n ≤ Real.sin θ^2 := by
    have e := Real.sin_sq_add_cos_sq θ
    rw [g] at e
    nlinarith
  have w : 0 < |Real.sin θ| := abs_pos.mpr (by
    intro r
    rw [r] at q
    linarith)
  have u := kernel_eq p g
  constructor
  · have r := sin_multiple m θ
    rw [←u,abs_mul,abs_mul,Nat.abs_cast] at r
    have a := le_of_mul_le_mul_right (r.trans_eq (one_mul _).symm) (by positivity)
    simpa using pow_le_pow_left₀ (abs_nonneg _) a 2
  have r : Real.sin (m*θ)^2 ≤ 1 := by nlinarith [Real.sin_sq_add_cos_sq (m*θ)]
  rw [←u,mul_pow,mul_pow,←mul_assoc] at r
  rw [←mul_assoc]
  calc
    _ ≤ ((kernel n m).eval z)^2 * (m:ℝ)^2 * (Real.sin θ^2*n) :=
      mul_le_mul_of_nonneg_left ((div_le_iff₀ N).mp q) (by positivity)
    _ ≤ n := by rw [←mul_assoc];exact mul_le_of_le_one_left N.le r

end
end EpsNets3D.Transversals.Rank
