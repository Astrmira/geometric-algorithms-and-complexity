module

public import Mathlib.Analysis.InnerProductSpace.Symmetric
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    {A : H →ₗ[ℝ] H} {x z v b : H} {d δ h γ D : ℝ}

def form (A : H →ₗ[ℝ] H) (b : H) (d : ℝ) (x : H) : ℝ :=
  inner ℝ (A x) x + 2 * inner ℝ b x + d

def level (A : H →ₗ[ℝ] H) (b x : H) : ℝ := inner ℝ (A x + b) x

def defect (A : H →ₗ[ℝ] H) (b x : H) : H := A x + b - level A b x • x

def numerator (A : H →ₗ[ℝ] H) (b : H) (d : ℝ) (x v : H) (t : ℝ) : ℝ :=
  let w := (1-t^2) • x + (2*t) • v
  inner ℝ (A w) w + 2*(1+t^2)*inner ℝ b w + (1+t^2)^2*d

def Flat (A : H →ₗ[ℝ] H) (b : H) (d δ h : ℝ) (x : H) : Prop :=
  ‖x‖ = 1 ∧ |form A b d x| ≤ δ ∧ ∀ v : H, ‖v‖ = 1 → inner ℝ v x = 0 →
    ∀ t : ℝ, |t| ≤ h/4 → |numerator A b d x v t| ≤ 8*δ

theorem on_circle (t : ℝ) :
    numerator A b d x v t = (1+t^2)^2 *
      form A b d ((1+t^2)⁻¹ • ((1-t^2) • x + (2*t) • v)) := by
  unfold numerator form
  dsimp only
  rw [map_smul, real_inner_smul_left, real_inner_smul_right, real_inner_smul_right]
  have hp : 0 < 1+t^2 := by positivity
  field_simp

theorem orthogonal (hx : ‖x‖ = 1) : inner ℝ (defect A b x) x = 0 := by
  rw [defect,inner_sub_left,real_inner_smul_left,real_inner_self_eq_norm_sq,hx,level]
  ring

-- 先取奇部，再精确消去三次项。
theorem odd_part (hs : A.IsSymmetric) (t : ℝ) :
    numerator A b d x v t - numerator A b d x v (-t) =
    8*t*((1-t^2)*inner ℝ (A x) v + (1+t^2)*inner ℝ b v) := by
  unfold numerator
  dsimp only
  simp only [map_add, map_smul, inner_add_left, inner_add_right,
    real_inner_smul_left, real_inner_smul_right]
  rw [hs v x,real_inner_comm (A x) v]
  ring

theorem stencil (hs : A.IsSymmetric) (hv : inner ℝ v x = 0) (a : ℝ) :
    numerator A b d x v (-(2*a)) - 8*numerator A b d x v (-a) +
    8*numerator A b d x v a - numerator A b d x v (2*a) =
    48*a*inner ℝ (defect A b x) v := by
  rw [defect,inner_sub_left,real_inner_smul_left,real_inner_comm v x,hv,inner_add_left]
  linarith only [odd_part (d := d) (b := b) (x := x) (v := v) hs a,
    odd_part (d := d) (b := b) (x := x) (v := v) hs (2*a)]

theorem flat_error (hs : A.IsSymmetric) (hh : 0 < h) (hx : Flat A b d δ h x) :
    ‖defect A b x‖ ≤ 24*δ/h := by
  have hδ := (abs_nonneg _).trans hx.2.1
  by_cases hz : defect A b x = 0
  · rw [hz,norm_zero]
    positivity
  let v := ‖defect A b x‖⁻¹ • defect A b x
  have hn : ‖v‖ = 1 := by
    unfold v
    rw [norm_smul,Real.norm_eq_abs,abs_of_pos (by positivity),inv_mul_cancel₀ (norm_ne_zero_iff.mpr hz)]
  have hv : inner ℝ v x = 0 := by
    unfold v
    rw [real_inner_smul_left,orthogonal hx.1,mul_zero]
  have hi : inner ℝ (defect A b x) v = ‖defect A b x‖ := by
    unfold v
    rw [real_inner_smul_right, real_inner_self_eq_norm_sq]
    field_simp
  have e := stencil (b := b) (d := d) hs hv (h/8)
  rw [hi] at e
  have u := hx.2.2 v hn hv
  apply (le_div_iff₀ hh).mpr
  linarith only [e, (abs_le.mp (u (-(2*(h/8))) (abs_le.mpr (by constructor <;> linarith)))).2,
    (abs_le.mp (u (-(h/8)) (abs_le.mpr (by constructor <;> linarith)))).1,
    (abs_le.mp (u (h/8) (abs_le.mpr (by constructor <;> linarith)))).2,
    (abs_le.mp (u (2*(h/8)) (abs_le.mpr (by constructor <;> linarith)))).1]

end
end EpsNets3D.Transversals.Darboux
