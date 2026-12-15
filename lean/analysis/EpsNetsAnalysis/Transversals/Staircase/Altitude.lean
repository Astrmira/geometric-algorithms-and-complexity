module

public import Mathlib.Analysis.InnerProductSpace.SingularValues

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]

-- 投影到由 a 与 b 确定的整条直线。两点重合时以该点本身作投影。
def along (x a b : E) : ℝ := ⟪x-a,b-a⟫ / ‖b-a‖^2
def off (x a b : E) := (x-a) - along x a b • (b-a)
def altitude (x a b : E) := ‖off x a b‖

theorem off_perp (x a b : E) : ⟪off x a b,b-a⟫ = 0 := by
  by_cases h : b = a
  · simp [h]
  have hb := norm_ne_zero_iff.mpr (sub_ne_zero.mpr h)
  unfold off along
  rw [inner_sub_left, real_inner_smul_left,real_inner_self_eq_norm_sq]
  field_simp
  ring

theorem off_dot (x a b : E) : ⟪off x a b,x-a⟫ = altitude x a b ^ 2 := by
  have he : ⟪off x a b,off x a b⟫ = ⟪off x a b,x-a⟫ := by
    conv => lhs; arg 3; unfold off
    rw [inner_sub_right,real_inner_smul_right,off_perp,mul_zero,sub_zero]
  rw [← he,real_inner_self_eq_norm_sq]
  rfl

theorem altitude_nonneg (x a b : E) : 0 ≤ altitude x a b := norm_nonneg _

theorem normal_witness (x a b : E) :
    ∃ u : E, ‖u‖ ≤ 1 ∧ ⟪u,b-a⟫ = 0 ∧ ⟪u,x-a⟫ = altitude x a b := by
  by_cases h : altitude x a b = 0
  · exact ⟨0, by simp, by simp, by simp [h]⟩
  have hp := lt_of_le_of_ne (altitude_nonneg x a b) (Ne.symm h)
  refine ⟨(altitude x a b)⁻¹ • off x a b, ?_, ?_, ?_⟩
  · rw [norm_smul, Real.norm_eq_abs, abs_of_pos (inv_pos.mpr hp)]
    change (altitude x a b)⁻¹ * altitude x a b ≤ 1
    exact (inv_mul_cancel₀ h).le
  · rw [real_inner_smul_left,off_perp,mul_zero]
  · rw [real_inner_smul_left,off_dot]
    field_simp

theorem dual_altitude {u a b : E} (hu : ‖u‖ ≤ 1) (ho : ⟪u,b-a⟫ = 0) (x : E) :
    |⟪u,x-a⟫| ≤ altitude x a b := by
  have h := abs_real_inner_le_norm u (off x a b)
  have he : ⟪u,off x a b⟫ = ⟪u,x-a⟫ := by
    rw [off, inner_sub_right, real_inner_smul_right,ho,mul_zero,sub_zero]
  rw [he] at h
  exact h.trans (mul_le_of_le_one_left (norm_nonneg _) hu)

theorem altitude_flip (x a b : E) : altitude x a b = altitude x b a := by
  suffices ∀ x a b : E, altitude x a b ≤ altitude x b a from le_antisymm (this x a b) (this x b a)
  intro p q r
  obtain ⟨u,hu,ho,he⟩ := normal_witness p q r
  have hf : ⟪u,q-r⟫ = 0 := by rw [← neg_sub, inner_neg_right,ho,neg_zero]
  have hh := dual_altitude hu hf p
  rw [show p-r = p-q - (r-q) by abel,inner_sub_right,ho,sub_zero,he] at hh
  exact (le_abs_self _).trans hh

theorem altitude_base (x a b : E) :
    (altitude x a b)^2 * ‖b-a‖^2 = ‖x-a‖^2 * ‖b-a‖^2 - ⟪x-a,b-a⟫^2 := by
  by_cases h : b = a
  · simp [h]
  have hb := norm_ne_zero_iff.mpr (sub_ne_zero.mpr h)
  rw [← off_dot, off,inner_sub_left,real_inner_self_eq_norm_sq,real_inner_smul_left,
    real_inner_comm (x-a) (b-a),along]
  field_simp

theorem swap_area (x a b : E) : altitude x a b * ‖b-a‖ = altitude b a x * ‖x-a‖ := by
  have he : (altitude x a b * ‖b-a‖)^2 = (altitude b a x * ‖x-a‖)^2 := by
    rw [mul_pow, mul_pow, altitude_base, altitude_base, real_inner_comm (x-a) (b-a),mul_comm]
  exact (sq_eq_sq₀ (mul_nonneg (altitude_nonneg _ _ _) (norm_nonneg _))
    (mul_nonneg (altitude_nonneg _ _ _) (norm_nonneg _))).mp he

end
end EpsNets3D.Transversals.Staircase
