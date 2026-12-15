module

public import EpsNetsAnalysis.Transversals.Proof17.Antiderivative

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {a b r d : ℝ} {F : ℝ → ℝ → ℝ}

def rate (a l M : ℝ) := 2/l*(a+2/l)*M

theorem haze_cap (p : 0 < l) (k : 0 ≤ a) (e : a ≤ x) :
    haze l x ≤ 2/l*(a+2/l)* exp (-a*l) := by
  have t := decreasing (c:=2) (mul_le_mul_of_nonneg_left e p.le)
    (by linarith [mul_nonneg p.le k])
  rw [haze,neg_mul,show -a*l= -(l*a) by ring]
  have u := mul_le_mul_of_nonneg_left t (show 0 ≤ 2/l^2 by positivity)
  rw [mul_assoc]
  refine u.trans_eq ?_
  field_simp

theorem fixed_cap (p : 0 < l) (k : 0 ≤ a) (e : l ≤ s) {M : ℝ} (t : 0 ≤ M) :
    rate a s M ≤ rate a l M := by
  have r := p.trans_le e
  have u := div_le_div_of_nonneg_left (by norm_num : (0:ℝ) ≤ 2) p e
  exact mul_le_mul_of_nonneg_right
    (mul_le_mul u (add_le_add le_rfl u) (by positivity) (by positivity)) t

theorem pay_rate (p : 0 < l) (k : 0 ≤ a) (e : l ≤ s) {M : ℝ} (t : 0 ≤ M)
    (w : Window a b f) (g : zeroth f 1 ≤ M) :
    traceFee s f ≤ rate a l M * exp (-a*s) := by
  have u := p.trans_le e
  have i : Continuous (fun x => haze s x * f x) := by have := w.1;unfold haze;fun_prop
  have h : (∫ x in (0:ℝ)..1, haze s x * f x) ≤ 2/s*(a+2/s)*exp (-a*s) * zeroth f 1 := by
    rw [zeroth,← intervalIntegral.integral_const_mul]
    refine intervalIntegral.integral_mono_on zero_le_one (i.intervalIntegrable _ _)
      ((w.1.const_mul _).intervalIntegrable _ _) ?_
    intro x _
    rcases le_total a x with v|v
    · exact mul_le_mul_of_nonneg_right (haze_cap u k v) (w.2.1 _)
    rw [w.2.2.1 _ v,mul_zero,mul_zero]
  refine h.trans ((mul_le_mul_of_nonneg_left g (by positivity)).trans ?_)
  rw [mul_right_comm _ (exp _)]
  exact mul_le_mul_of_nonneg_right (fixed_cap p k e t) (exp_pos _).le

theorem pay_total (p : 0 < a) (l s : ℝ) {M : ℝ} (t : 0 ≤ M) :
    (∫ x in l..s, M * exp (-a*x)) ≤ M * exp (-a*l) / a := by
  have c : Continuous (fun x => M * exp (-a*x)) := by fun_prop
  have d (x : ℝ) : HasDerivAt (fun y => -M * exp (-a*y) / a) (M * exp (-a*x)) x := by
    convert ((((hasDerivAt_id' x).const_mul (-a)).exp).const_mul (-M)).div_const a using 1
    field_simp
  rw [intervalIntegral.integral_eq_sub_of_hasDerivAt (fun x _ => d x) (c.intervalIntegrable _ _)]
  simp only [neg_mul,neg_div]
  linarith only [show 0 ≤ M * exp (-(a*s)) / a by positivity]

end
end EpsNets3D.Transversals.Records.Large
