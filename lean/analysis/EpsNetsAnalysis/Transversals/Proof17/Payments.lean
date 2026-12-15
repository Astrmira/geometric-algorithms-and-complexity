module

public import EpsNetsAnalysis.Transversals.Proof17.Probe

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}
  {a b l s : ℝ}
open Real
variable [IsProbabilityMeasure μ]

theorem fees (p : 0 < q) (w : 0 ≤ a) (u : a ≤ b) :
    (∫ l in a..b, small (l/q)) ≤ q * exp (-(a/q)) * (a/q+2) := by
  let F (x : ℝ) := -q*exp (-(x/q))*(x/q+2)
  have c : Continuous (fun x => small (x/q)) := by unfold small;fun_prop
  have e (x : ℝ) : HasDerivAt F (small (x/q)) x := by
    have d := (hasDerivAt_id' x).div_const q
    convert ((d.neg.exp).const_mul (-q)).fun_mul (d.add_const 2) using 1
    simp only [Pi.neg_apply,small]
    field_simp
    ring
  rw [intervalIntegral.integral_eq_sub_of_hasDerivAt (fun x _ => e x) (c.intervalIntegrable _ _)]
  have y := w.trans u
  unfold F
  linarith only [show 0 ≤ q * exp (-(b/q)) * (b/q+2) by positivity]

theorem capB_deriv (a x : ℝ) :
    HasDerivAt (fun l => -capB (l-a)) (capA (x-a)) x := by
  have h := (hasDerivAt_id' x).sub_const a
  have k := ((((h.fun_pow 2).const_mul 2).fun_add (h.const_mul 9)).add_const 15)
  convert (k.fun_mul h.neg.exp).neg using 1
  · rfl
  simp only [capA,Pi.neg_apply]
  norm_num
  ring

theorem convex_cost (u : a ≤ b) (h : 0 < l) (y : l ≤ a) :
    (∫ x in a..b, capA (x-l)/l) ≤ capB (a-l)/l := by
  have g : Continuous (fun x => capA (x-l)/l) := by unfold capA;fun_prop
  rw [intervalIntegral.integral_eq_sub_of_hasDerivAt (fun x _ => (capB_deriv l x).div_const l)
    (g.intervalIntegrable _ _)]
  have z := sub_nonneg.mpr (y.trans u)
  have k : 0 ≤ capB (b-l) / l := by unfold capB;positivity
  rw [neg_div,neg_div]
  linarith

theorem convex_total (d : Setup R p q μ) (e : Uniform μ)
    (y : ∀ t, 3 ≤ t → vertices μ t = t) (n : ℕ)
    (a0 : 6 ≤ a) (u : a ≤ b) (h : 0 < l) (t : l < 2*a/5)
    (m : 0 < s) (r : s < 2*a/5) :
    cost R p q n a + (∫ v in a..b, use R p q n v) ≤
    3/4*a + a/4 * (small (a/q) + capA (a-l)/l) +
      (q*exp (-(a/q))*(a/q+2) + capB (a-s)/s) := by
  have k : 0 ≤ a := by linarith
  refine add_le_add ((convex_init d y n k).trans (add_le_add_right
    (mul_le_mul_of_nonneg_left (convex_use d e n a0 h t) (by positivity)) _)) ?_
  have i : Continuous (fun x => small (x/q)) := by unfold small;fun_prop
  have j : Continuous (fun x => capA (x-s)/s) := by unfold capA;fun_prop
  have v (x : ℝ) (p : x ∈ Set.Icc a b) := convex_use d e n (a0.trans p.1) m (by linarith [p.1])
  refine (intervalIntegral.integral_mono_on u ((use_ct ..).intervalIntegrable a b)
    ((i.add j).intervalIntegrable _ _) v).trans ?_
  simp only [Pi.add_apply]
  rw [intervalIntegral.integral_add (i.intervalIntegrable _ _) (j.intervalIntegrable _ _)]
  exact add_le_add (fees d.pos k u) (convex_cost u m (by linarith))

end
end EpsNets3D.Transversals.Records.Large
