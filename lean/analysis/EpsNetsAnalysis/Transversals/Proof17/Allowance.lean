module

public import EpsNetsAnalysis.Transversals.Proof17.Primitive

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

theorem haze_le (b : 6 ≤ l) (u : 3/5 ≤ x) :
    haze l x ≤ exp (-l*x)*l*x^3 := by
  have z : 0 < l := by linarith
  have w : 0 < x := by linarith
  have y : (3:ℝ) ≤ l*x := by nlinarith
  have a : 2*(l*x+2) ≤ (l*x)^3 := by
    have e : 0 ≤ (l*x)^2 - 9 := by nlinarith
    nlinarith [mul_nonneg e (show 0 ≤ l*x by positivity)]
  unfold haze
  rw [show exp (-l*x)*l*x^3 = l*x^3*exp (-l*x) by ring]
  apply mul_le_mul_of_nonneg_right _ (exp_pos _).le
  rw [div_mul_eq_mul_div,div_le_iff₀ (by positivity)]
  linarith only [a]

theorem allowance (b : 6 ≤ l) (c : Continuous f) (p : ∀ y, 0 ≤ f y)
    (w : ∀ y, y ≤ 3/5 → f y = 0) (u : 0 ≤ x) :
    haze l x * f x ≤ x^2 * profileAt l f x := by
  have a : 0 ≤ zeroth f x := intervalIntegral.integral_nonneg u fun y _ => p y
  have e : 0 ≤ bend f x := by
    have y : 0 ≤ wedge f x := by
      rw [wedge_eq c]
      exact intervalIntegral.integral_nonneg u fun y t => mul_nonneg (sub_nonneg.mpr t.2) (p y)
    unfold wedge at y;unfold bend
    linarith [mul_nonneg u a]
  have z : 0 ≤ l := by linarith
  have k : haze l x * f x ≤ exp (-l*x)*l*x^3 * f x := by
    rcases le_total x (3/5) with i|i
    · rw [w x i,mul_zero,mul_zero]
    exact mul_le_mul_of_nonneg_right (haze_le b i) (p _)
  unfold profileAt arm
  refine k.trans ?_
  linarith only [mul_nonneg (show 0 ≤ x^2*exp (-l*x)*l by positivity) a,
    mul_nonneg (show 0 ≤ x^2*exp (-l*x)*l^2 by positivity) e]

omit [IsProbabilityMeasure μ] in
theorem convex_fee (e : Uniform μ) (z : 0 < q) (m : q ≤ 1) (b : 6 ≤ l)
    (c : Continuous f) (p : ∀ y, 0 ≤ f y) (w : ∀ y, y ≤ 3/5 → f y = 0)
    (o : ∀ y, 1 ≤ y → f y = 0) :
    q * traceFee l f + mean μ q (profileAt l f) ≤
    zeroth (fun x => capA (l*x)/l * f x) 1 := by
  have t : 1 ≤ 1/q := (one_le_div z).mpr m
  have t0 : 0 ≤ 1/q := by positivity
  have h : Continuous (fun x => haze l x * f x) := by unfold haze;fun_prop
  have a : Continuous (fun x => capA (l*x)/l * f x) := by unfold capA;fun_prop
  have u : Continuous (fun x => (x-q*x^2)*profileAt l f x) :=
    (by fun_prop : Continuous (fun x => x-q*x^2)).mul (profile_ct l c)
  rw [integral_model e z (profile_ct l c),traceFee,← contained h
    (fun x y => by rw [o x y,mul_zero]) t,← contained a (fun x y => by rw [o x y,mul_zero]) t]
  unfold zeroth
  rw [← intervalIntegral.integral_const_mul,← intervalIntegral.integral_add
    (f:=fun x => q*(haze l x*f x)) ((continuous_const.mul h).intervalIntegrable _ _) (u.intervalIntegrable _ _)]
  refine le_trans ?_ (full_cost (by linarith : 0 < l) c p t0)
  refine intervalIntegral.integral_mono_on t0
    (((continuous_const.mul h).add u).intervalIntegrable _ _)
    ((continuous_id.mul (profile_ct l c)).intervalIntegrable _ _) ?_
  intro x y
  linarith only [mul_le_mul_of_nonneg_left (allowance b c p w y.1) z.le]

end
end EpsNets3D.Transversals.Records.Large
