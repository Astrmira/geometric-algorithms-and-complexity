module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Relay
noncomputable section
open scoped Classical
open Finset

def tangent (δ b c : ℝ) := δ*(2*b*c-c^2)

def bracket (z β V : ℝ) := 2*z-β*(z^2-V^2/4)

def line (δ b c U z V : ℝ) := tangent δ b c + U^2 * bracket z (b-c) V

theorem affine (δ b c U z V : ℝ) :
    line δ b c U z V =
      (-δ*c^2 + U^2*(2*z+c*(z^2-V^2/4))) + b*(2*δ*c - U^2*(z^2-V^2/4)) := by
  unfold line tangent bracket
  ring

theorem test {T U : ℝ} (ht : 0 < T) (hu : 0 < U) (δ c z V x X : ℝ) :
    let b := c + 1/T
    (line δ b c U z V - (δ*b^2+T*(x-X)^2)) * T/U^2 =
    V^2/4-(T-z)^2 + T^2*(1-(x-X)^2/U^2)-δ/(T*U^2) := by
  unfold line tangent bracket
  dsimp
  field_simp
  ring

theorem continuation {l : ℝ} (hl : 0 < l) (δ b c U V X y : ℝ) :
    line δ b c U (1+y) V =
      tangent δ b c + U^2*bracket (1+((X+l*y)-X)/l) (b-c) V := by
  have e : ((X+l*y)-X)/l = y := by field_simp; ring
  rw [e]
  rfl

theorem quadratic {l : ℝ} (hl : 0 < l) (δ b c U V X : ℝ) :
    ∃ A D C : ℝ, ∀ x : ℝ,
      tangent δ b c + U^2*bracket (1+(x-X)/l) (b-c) V = A+D*x+C*x^2 := by
  refine ⟨tangent δ b c + U^2*bracket (1-X/l) (b-c) V,
    U^2*(2/l-2*(b-c)*(1-X/l)/l),-U^2*(b-c)/l^2,?_⟩
  intro x
  unfold bracket
  field_simp
  ring

theorem exposure {z β V : ℝ} (h₁ : -2 ≤ β) (h₂ : β ≤ -1)
    (hv : V^2 ≤ 1) : -2 ≤ bracket z β V := by
  unfold bracket
  nlinarith [sq_nonneg (z+1), mul_le_mul_of_nonneg_right h₂ (sq_nonneg z),
    mul_le_mul_of_nonneg_right h₁ (sq_nonneg V)]

theorem far {z β V : ℝ} (h₁ : -2 ≤ β) (h₂ : β ≤ -1)
    (hv : V^2 ≤ 1) (hz : 8 ≤ |z|) :
    z^2/2 ≤ bracket z β V := by
  unfold bracket
  have h := mul_le_mul_of_nonneg_right h₂ (sq_nonneg z)
  have g := mul_le_mul_of_nonneg_right h₁ (sq_nonneg V)
  rcases le_abs.mp hz with p|p <;> nlinarith

end
end EpsNets3D.Transversals.Relay
