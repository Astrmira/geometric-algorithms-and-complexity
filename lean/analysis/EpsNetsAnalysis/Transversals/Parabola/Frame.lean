module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Parabola
noncomputable section
open scoped Classical
open Finset

/-- 整数相似变换的列向量直接作用于坐标。 -/
def u (h x y z : ℝ) := -x + 2*h^2*y - 2*h*z
def v (h x y z : ℝ) := 2*h^2*x - y - 2*h*z
def w (h x y z : ℝ) := 2*h*x + 2*h*y + (2*h^2-1)*z

theorem similarity (h x y z : ℝ) :
    u h x y z ^ 2 + v h x y z ^ 2 + w h x y z ^ 2 =
    (2*h^2+1)^2*(x^2+y^2+z^2) := by
  unfold u v w
  ring

theorem lattice (h x y z : ℤ) :
    ∃ a b c : ℤ, -a = x ∧ 2*h^2*a + b + h*c = y ∧ 2*h*a + c = z := by
  exact ⟨-x,y-h*z,z+2*h*x,by ring,by ring,by ring⟩

theorem transverse {h : ℝ} (hh : 1 ≤ h) (a b c : ℝ)
    (hb : |b| ≤ 1/2) (hc : |c| ≤ 1/2) :
    ∃ d : ℝ, (-a + d)^2 + (2*h^2*a + b + h*c - 2*h^2*d)^2 +
      (2*h*a + c - 2*h*d)^2 ≤ (2/h)^2 := by
  have hp : 0 < h := by linarith
  refine ⟨a+b/(2*h^2)+c/(2*h),?_⟩
  have h1 : (-(a)+(a+b/(2*h^2)+c/(2*h))) = (b/h+c)/(2*h) := by
    field_simp
    ring
  have h2 : 2*h^2*a+b+h*c-2*h^2*(a+b/(2*h^2)+c/(2*h)) = 0 := by
    field_simp
    ring
  have h3 : 2*h*a+c-2*h*(a+b/(2*h^2)+c/(2*h)) = -b/h := by
    field_simp
    ring
  have q : |b/h+c| ≤ 1 := by
    refine (abs_add_le ..).trans ?_
    rw [abs_div,abs_of_pos hp]
    have t : |b|/h ≤ 1/2 := (div_le_iff₀ hp).mpr (by linarith)
    linarith
  rw [h1,h2,h3]
  have h4 := (sq_le_sq.mpr (show |b/h+c| ≤ |(1:ℝ)| by simpa using q))
  have h5 := (sq_le_sq.mpr (show |b| ≤ |(1:ℝ)| by rw [abs_one]; linarith))
  rw [div_pow,div_pow,div_pow,mul_pow,neg_sq]
  generalize b/h+c = t at *
  field_simp
  linarith

end
end EpsNets3D.Transversals.Parabola
