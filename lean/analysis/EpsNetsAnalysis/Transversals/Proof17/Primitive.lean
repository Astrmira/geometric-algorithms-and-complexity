module

public import EpsNetsAnalysis.Transversals.Proof17.ConvexInit

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

def capA (z : ℝ) := (2*z^2+5*z+6)*exp (-z)
def capB (z : ℝ) := (2*z^2+9*z+15)*exp (-z)
def remnant (l : ℝ) (f : ℝ → ℝ) (x : ℝ) :=
  exp (-l*x)*((2*l*x^2+6*x+6/l)*zeroth f x - (l*x+1)*first f x)

theorem zero_deriv (c : Continuous f) (x : ℝ) : HasDerivAt (zeroth f) (f x) x :=
  intervalIntegral.integral_hasDerivAt_right (c.intervalIntegrable _ _)
    c.stronglyMeasurable.stronglyMeasurableAtFilter c.continuousAt

theorem first_deriv (c : Continuous f) (x : ℝ) : HasDerivAt (first f) (x*f x) x :=
  zero_deriv (f:=fun x => x*f x) (continuous_id.mul c) x

theorem remnant_deriv (l0 : 0 < l) (c : Continuous f) (x : ℝ) :
    HasDerivAt (remnant l f) (capA (l*x)/l*f x - x*profileAt l f x) x := by
  have y := hasDerivAt_id' x
  have a := ((((y.fun_pow 2).const_mul (2*l)).fun_add (y.const_mul 6)).add_const (6/l)).fun_mul (zero_deriv c x)
  have b := ((y.const_mul l).add_const 1).fun_mul (first_deriv c x)
  have e := (y.const_mul (-l)).exp.fun_mul (a.fun_sub b)
  convert e using 1
  · rfl
  unfold capA profileAt arm bend
  rw [neg_mul]
  norm_num
  field_simp
  ring

theorem remnant_nn (l0 : 0 < l) (c : Continuous f) (p : ∀ y, 0 ≤ f y) (u : 0 ≤ x) :
    0 ≤ remnant l f x := by
  have b : 0 ≤ zeroth f x := intervalIntegral.integral_nonneg u (fun _ _ => p _)
  have d : 0 ≤ x*zeroth f x - first f x := by
    rw [← wedge,wedge_eq c]
    exact intervalIntegral.integral_nonneg u fun y a => mul_nonneg (sub_nonneg.mpr a.2) (p y)
  unfold remnant
  apply mul_nonneg (exp_pos _).le
  have a := mul_nonneg (show 0 ≤ l*x+1 by positivity) d
  linarith only [a,mul_nonneg (show 0 ≤ l*x^2+5*x+6/l by positivity) b]

theorem full_cost (l0 : 0 < l) (c : Continuous f) (p : ∀ y, 0 ≤ f y)
    (r : 0 ≤ x) :
    (∫ t in (0:ℝ)..x, t*profileAt l f t) ≤ ∫ t in (0:ℝ)..x, capA (l*t)/l*f t := by
  have g : Continuous (fun x => capA (l*x)/l*f x) := by unfold capA;fun_prop
  have u : Continuous (fun x => x*profileAt l f x) := continuous_id.mul (profile_ct _ c)
  have a := intervalIntegral.integral_eq_sub_of_hasDerivAt (a:=(0:ℝ)) (b:=x)
    (fun t _ => remnant_deriv l0 c t) ((g.sub u).intervalIntegrable _ _)
  have y : remnant l f 0 = 0 := by simp [remnant,zeroth,first]
  rw [y,sub_zero,intervalIntegral.integral_sub (g.intervalIntegrable _ _) (u.intervalIntegrable _ _)] at a
  exact sub_nonneg.mp (a.symm ▸ remnant_nn l0 c p r)

end
end EpsNets3D.Transversals.Records.Large
