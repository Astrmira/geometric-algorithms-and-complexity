module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Tactic.LinearCombination

@[expose] public section

namespace EpsNets3D.Transversals.Shells
noncomputable section
open scoped Classical
open Finset

def bend (x y r : ℝ) := (x^2 + y^2) / (4*r^2)

def axial (r b : ℝ) := -(r*(1-b))/(1+b)

theorem sphere {x y r : ℝ} (hr : 0 < r) :
    let b := bend x y r
    (x/(1+b))^2 + (y/(1+b))^2 + (axial r b)^2 = r^2 := by
  intro b
  have hb : 0 ≤ b := by unfold b bend; positivity
  have h : x^2+y^2 = b*(4*r^2) := by unfold b bend; field_simp
  unfold axial
  field_simp
  linear_combination h

theorem displacement {x y r : ℝ} (hr : 0 < r) :
    let b := bend x y r
    (x/(1+b)-x)^2 + (y/(1+b)-y)^2 + (axial r b+r)^2 =
      (x^2+y^2)*b/(1+b) := by
  intro b
  have hb : 0 ≤ b := by unfold b bend; positivity
  have h : x^2+y^2 = b*(4*r^2) := by unfold b bend; field_simp
  unfold axial
  field_simp
  linear_combination -b * h

theorem tolerance {x y r W δ : ℝ} (hr : 0 < r) (hW : x^2 + y^2 ≤ W^2)
    (ht : 2*W^2 ≤ δ*r) :
    let b := bend x y r
    (x/(1+b)-x)^2 + (y/(1+b)-y)^2 + (axial r b+r)^2 ≤ (δ/4)^2 := by
  intro b
  rw [displacement hr]
  have hb : 0 ≤ b := by unfold b bend; positivity
  have hx : 0 ≤ x^2+y^2 := by positivity
  calc
    _ ≤ (x^2+y^2)*b := (div_le_iff₀ (by positivity : 0 < 1+b)).mpr
      (by nlinarith [mul_nonneg hx (sq_nonneg b)])
    _ = ((x^2+y^2)/(2*r))^2 := by unfold b bend; field_simp; ring
    _ ≤ _ := by
      apply pow_le_pow_left₀ (by positivity)
      apply (div_le_iff₀ (by positivity : 0 < 2*r)).mpr
      linarith

theorem projection_inj {x y u v r : ℝ} (hr : 0 < r)
    (hx : x/(1+bend x y r) = u/(1+bend u v r))
    (hy : y/(1+bend x y r) = v/(1+bend u v r))
    (hz : axial r (bend x y r) = axial r (bend u v r)) : x = u ∧ y = v := by
  have h₁ : 0 < 1 + bend x y r := by unfold bend; positivity
  have h₂ : 0 < 1 + bend u v r := by unfold bend; positivity
  unfold axial at hz
  have hg := (div_eq_div_iff h₁.ne' h₂.ne').mp hz
  have e : bend x y r = bend u v r := by
    apply mul_left_cancel₀ hr.ne'
    linarith
  rw [e] at hx hy
  exact ⟨(div_left_inj₀ h₂.ne').mp hx, (div_left_inj₀ h₂.ne').mp hy⟩

end
end EpsNets3D.Transversals.Shells
