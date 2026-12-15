module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

-- 齐次坐标中带参数 c 的两支二次式，保留退化方向的全部系数。
def first (a b d : ℝ) := a*d-b^2
def second (d u v : ℝ) := d*v-u^2
def deform (a b d u v : ℝ) := a*v-2*b*u+d^2

theorem chart_relation (a b d u v c : ℝ) :
    let U := d+c*v
    let H := a+c*U+(1-2*c^2)*v
    let P := b+c*u
    let W := (H+U)/2
    let Z := (H-U)/2
    first a b d + second d u v + c * deform a b d u v =
      W^2-Z^2-P^2-(1-c^2)*u^2-c*(1-c^2)*v^2 := by
  dsimp only [first,second,deform]
  ring

theorem quartic_family (t r c : ℝ) (hc : 0 < c) :
    let u := t^3+r
    let v := t^4+2*t*r+r^2/(t^2+c)
    first 1 t (t^2) = 0 ∧
    deform 1 t (t^2) u v = r^2/(t^2+c) ∧
    second (t^2) u v = -c * deform 1 t (t^2) u v := by
  dsimp only [first,deform,second]
  constructor
  · ring
  constructor
  · ring
  field_simp
  ring

theorem quartic_residual (t y ε : ℝ) (ht : 1 ≤ t) (hy : |y| ≤ 1) (he : 0 < ε) :
    let u := t^3+ε*y
    let v := t^4+2*t*(ε*y)+(ε*y)^2/(t^2+ε^2)
    |ε^2 * deform 1 t (t^2) u v| ≤ ε^4 := by
  dsimp only
  have hh := (quartic_family t (ε*y) (ε^2) (by positivity)).2.1
  rw [hh,abs_of_nonneg (by positivity),← mul_div_assoc]
  apply (div_le_iff₀ (by positivity)).mpr
  have hty : y^2 ≤ t^2 := by
    simpa only [sq_abs] using pow_le_pow_left₀ (abs_nonneg _) (hy.trans ht) 2
  linarith only [mul_le_mul_of_nonneg_left hty (by positivity : 0 ≤ ε^4),
    show 0 ≤ ε^6 by positivity]

-- 两个投影坐标足以恢复参数。四次幂来自变元替换的行列式。
theorem injective_projection {t s y z ε : ℝ}
    (ht : 0 < t) (hs : 0 < s) (he : ε ≠ 0)
    (h₁ : 1/t = 1/s) (h₂ : t+ε*y/t^2 = s+ε*z/s^2) : t=s ∧ y=z := by
  have hw : t = s := by field_simp at h₁; linarith
  subst s
  have hh := add_left_cancel h₂
  field_simp at hh
  exact ⟨rfl,hh⟩

theorem area_factor (ε t y : ℝ) :
    (-1/t^2)*(ε/t^2) - 0*(1-2*ε*y/t^3) = -ε/t^4 := by
  ring

end
end EpsNets3D.Transversals.Staircase
