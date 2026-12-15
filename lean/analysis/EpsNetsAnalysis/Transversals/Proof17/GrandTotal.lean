module

public import EpsNetsAnalysis.Transversals.Proof17.IntegralRate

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

theorem small_total (w : 0 < q) (m : q ≤ 61/150) (u : startL ≤ b) :
    (∫ x in startL..b, small (x/q)) ≤ 17/1000000*q := by
  have t : 15 ≤ startL/q := (le_div_iff₀ w).mpr (by unfold startL;linarith)
  refine (fees w start_pos.le u).trans ?_
  linarith only [mul_le_mul_of_nonneg_left (weak_exp t) w.le]

theorem full_bill (d : Setup R p q μ) (n : ℕ) (v : splitL ≤ b) :
    cost R p q n startL + (∫ x in startL..b, use R p q n x) ≤ 5989/1000 := by
  have i := sum_rate d n start_pos (by norm_num) start_le (by norm_num) window1.1 window1.2
    (by norm_num) middle_rate
  have j := sum_rate d n split_pos (by norm_num) v (by norm_num) window2.1 window2.2
    (by norm_num) last_rate
  have c : Continuous (fun x => small (x/q)) := by unfold small;fun_prop
  have t := small_total d.pos d.maxq (start_le.trans v)
  rw [← intervalIntegral.integral_add_adjacent_intervals
    (c.intervalIntegrable startL splitL) (c.intervalIntegrable splitL b)] at t
  have h := (mean_le d.sup (slab_ct b) roof_ct d.pos (slab_to_roof v)).trans
    (roof_bound d.sup d.shallow d.pos d.maxq)
  rw [slab_mean d.sup] at h
  rw [← intervalIntegral.integral_add_adjacent_intervals
    ((use_ct ..).intervalIntegrable startL splitL) ((use_ct ..).intervalIntegrable splitL b)]
  linarith only [i,j,t,h,d.pos,initial_bill d n]

theorem general_bound (d : Setup R p q μ) : q * (opt R:ℝ) ≤ 5989/1000 := by
  refine close d.pos d.rich start_pos.le fun n b y => ?_
  refine le_trans (add_le_add le_rfl ?_) (full_bill d n (le_max_left splitL b))
  refine intervalIntegral.integral_mono_interval le_rfl y (le_max_right _ _) ?_
    ((use_ct ..).intervalIntegrable _ _)
  filter_upwards [ae_restrict_mem measurableSet_Ioc] with x u
  exact use_nn R p d.pos n (start_pos.trans u.1).le

/-- 一般三维半空间表。先作有限列约化，再分小最优值与大最优值。 -/
theorem weighted_general [Fintype J] (pl : Atlas.Plane4)
    (h : Spatial R) (z : 0 < q) (r : Rich R p q) :
    q * (opt R:ℝ) < 599/100 := by
  by_cases m : opt R ≤ 12
  · exact (h.weighted m z r).1.trans (by norm_num)
  obtain ⟨μ,i,d⟩ := arbitrary pl z r h (by omega)
  exact (general_bound d).trans_lt (by norm_num)

end
end EpsNets3D.Transversals.Records.Large
