module

public import EpsNetsAnalysis.Transversals.Proof17.RatesCheck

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

theorem initial_bill (d : Setup R p q μ) (n : ℕ) :
    cost R p q n startL ≤
    2*q + mean μ q (crest startL) + startL/4 * mean μ q (profileAt startL f0) +
      q*(1/10000+36/1000) := by
  have p0 := start_pos
  have b := pay_rate start_pos (by norm_num) le_rfl (by norm_num) window0.1 window0.2
  have e := (mul_le_mul_of_nonneg_left b (show 0 ≤ startL/4 by positivity)).trans head_rate
  have t := mul_le_mul_of_nonneg_left (probe d n start_pos window0.1 (by norm_num))
    (show 0 ≤ startL/4 by positivity)
  linarith only [bill d n start_pos.le,t,small_price d.pos d.maxq,mul_le_mul_of_nonneg_left e d.pos.le]

theorem sum_rate (d : Setup R p q μ) (n : ℕ)
    (pl : 0 < l) (pa : 0 < a) (u : l ≤ s) {M K : ℝ} (g : 0 ≤ M)
    (w : Window a b f) (h : zeroth f 1 ≤ M) (y : b ≤ 1)
    (v : rate a l M * exp (-a*l) / a ≤ K) :
    (∫ x in l..s, use R p q n x) ≤
    (∫ x in l..s, small (x/q)) + q*K + mean μ q (streamSum l s f) := by
  have c : Continuous (fun x => small (x/q)) := by unfold small;fun_prop
  have i : Continuous (fun x => rate a l M * exp (-a*x)) := by fun_prop
  have k := mean_ct d.sup (stream_ct w.1) q
  have b := c.fun_add (i.const_mul q)
  have e (x : ℝ) (p0 : x ∈ Set.Icc l s) : use R p q n x ≤
      small (x/q) + q*(rate a l M*exp (-a*x)) + mean μ q (stream f x) := by
    refine (probe d n (pl.trans_le p0.1) w y).trans ?_
    exact add_le_add (add_le_add le_rfl (mul_le_mul_of_nonneg_left
      (pay_rate pl pa.le p0.1 g w h) d.pos.le)) le_rfl
  refine (intervalIntegral.integral_mono_on u ((use_ct ..).intervalIntegrable _ _)
    ((b.fun_add k).intervalIntegrable _ _) e).trans ?_
  rw [intervalIntegral.integral_add (b.intervalIntegrable _ _) (k.intervalIntegrable _ _),
    intervalIntegral.integral_add (c.intervalIntegrable _ _) ((i.const_mul _).intervalIntegrable _ _),
    intervalIntegral.integral_const_mul,mean_swap d.sup (stream_ct w.1) u q]
  have t := (pay_total pa l s (M:=rate a l M) (by unfold rate;positivity)).trans v
  exact add_le_add (add_le_add le_rfl (mul_le_mul_of_nonneg_left t d.pos.le)) le_rfl

end
end EpsNets3D.Transversals.Records.Large
