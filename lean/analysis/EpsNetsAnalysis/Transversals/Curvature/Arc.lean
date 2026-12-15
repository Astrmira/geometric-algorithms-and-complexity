module

public import Mathlib.Analysis.SpecialFunctions.Sqrt
public import Mathlib.Analysis.SpecialFunctions.ExpDeriv
public import Mathlib.Analysis.Calculus.Deriv.Pow
public import Mathlib.Analysis.Calculus.Deriv.Inv
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Real

variable {u v x y s t a b l m z : ℝ}

def rad (u v x : ℝ) := 1 - (x*u*v^2)^2
def root (u v x : ℝ) := √(rad u v x)
def height (u v x : ℝ) := root u v x / (u^2*v)
def slope (u v x : ℝ) := -x*v^3 / root u v x
def speed (u v x : ℝ) := v / root u v x

theorem root_pos (h : 0 < rad u v x) : 0 < root u v x := sqrt_pos.mpr h

theorem root_sq (h : 0 < rad u v x) :
    root u v x ^ 2 = 1 - (x*u*v^2)^2 := Real.sq_sqrt h.le

/-- 以两个正参数表示椭圆上支，横、纵半轴的倒数分别为 u v² 与 u² v。 -/
theorem ellipse (r : 0 < u) (s : 0 < v) (h : 0 < rad u v x) :
    0 < height u v x ∧ (x*u*v^2)^2 + (height u v x * (u^2*v))^2 = 1 := by
  have w := root_pos h
  rw [height,div_mul_cancel₀ _ (by positivity),root_sq h]
  exact ⟨by positivity,by ring⟩

theorem speed_sq (h : 0 < rad u v x) :
    speed u v x ^ 2 = u^2 * slope u v x ^ 2 + v^2 := by
  have w := root_pos h
  rw [speed,slope]
  field_simp
  rw [root_sq h]
  ring

theorem rad_diff (u v x : ℝ) :
    HasDerivAt (rad u v) (-2*x*u^2*v^4) x := by
  have h := ((((hasDerivAt_id' x).mul_const u).mul_const (v^2)).pow 2).const_sub (1:ℝ)
  convert! h using 1
  ring

theorem root_diff (h : 0 < rad u v x) :
    HasDerivAt (root u v) (-x*u^2*v^4 / root u v x) x := by
  convert! (rad_diff u v x).sqrt h.ne' using 1
  rw [root]
  ring

theorem height_diff (r : 0 < u) (s : 0 < v) (h : 0 < rad u v x) :
    HasDerivAt (height u v) (slope u v x) x := by
  have w := root_pos h
  convert! (root_diff h).div_const (u^2*v) using 1
  rw [slope]
  field_simp

theorem speed_diff (h : 0 < rad u v x) :
    HasDerivAt (speed u v) (-slope u v x * u^2 * speed u v x^2) x := by
  have w := root_pos h
  convert! (hasDerivAt_const x v).div (root_diff h) w.ne' using 1
  rw [slope,speed]
  field_simp
  ring

theorem slope_diff (h : 0 < rad u v x) :
    HasDerivAt (slope u v) (-(speed u v x ^ 3)) x := by
  have w := root_pos h
  convert! ((hasDerivAt_id' x).neg.mul_const (v^3)).div (root_diff h) w.ne' using 1
  simp only [Pi.neg_apply]
  rw [speed]
  field_simp
  rw [root_sq h]
  ring

end
end EpsNets3D.Transversals.Curvature
