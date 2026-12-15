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

def power (A T R x y z : ℝ) :=
  (R*T)^2 + (R*T^2/2)^2 -
    ((A-x)^2+(R*T-y)^2+(-R*T^2/2-z)^2)

def score (K τ r T : ℝ) :=
  K*(τ^2-(T-τ)^2) - r^2*K^2*(1+τ^2)

theorem reduce {r : ℝ} (h : 0 < r) (A T x K τ : ℝ) :
    power A T (1/r) x (r*K*τ) (r*K) = score K τ r T - (A-x)^2 := by
  unfold power score
  field_simp
  ring

theorem normalized {R θ : ℝ} (hR : 0 < R) (ht : 0 < θ) (A T x τ : ℝ) :
    power A T R x (θ^2*τ/R) (θ^2/R) / θ^2 =
    τ^2-(T-τ)^2-((A-x)/θ)^2-(θ/R)^2*(1+τ^2) := by
  unfold power
  field_simp
  ring

theorem interpolate (K τ r x y z : ℝ) :
    (z-x)*score K τ r y = (z-y)*score K τ r x + (y-x)*score K τ r z +
        (z-x)*K*(y-x)*(z-y) := by
  unfold score
  ring

theorem inside {K τ r x y z : ℝ} (hx : x < y) (hz : y < z)
    (p : 0 < score K τ r x) (q : 0 < score K τ r z) :
    K*(y-x)*(z-y) < score K τ r y := by
  apply lt_of_mul_lt_mul_left _ (sub_nonneg.mpr (hx.trans hz).le)
  nlinarith [interpolate K τ r x y z, mul_pos (sub_pos.mpr hz) p,
    mul_pos (sub_pos.mpr hx) q]

theorem spread {K τ r x y z a b : ℝ} (hx : x < y) (hz : y < z)
    (p : score K τ r x ≤ a) (q : score K τ r z ≤ a)
    (hit : b < score K τ r y) :
    b - a < K*(y-x)*(z-y) := by
  apply lt_of_mul_lt_mul_left _ (sub_nonneg.mpr (hx.trans hz).le)
  nlinarith [interpolate K τ r x y z,
    mul_le_mul_of_nonneg_left p (sub_nonneg.mpr hz.le),
    mul_le_mul_of_nonneg_left q (sub_nonneg.mpr hx.le),
    mul_lt_mul_of_pos_left hit (sub_pos.mpr (hx.trans hz))]

end
end EpsNets3D.Transversals.Parabola
