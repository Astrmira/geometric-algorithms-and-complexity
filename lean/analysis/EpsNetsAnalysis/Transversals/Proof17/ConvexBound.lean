module

public import EpsNetsAnalysis.Transversals.Proof17.Numerics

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

theorem sum_prices (p : 0 < q) (u : q ≤ 61/150) :
    3/4*(633/100:ℝ) + (633/100)/4 *
      (small ((633/100)/q) + capA (633/100-146/100)/(146/100)) +
      (q*exp (-((633/100)/q))*((633/100)/q+2) + capB (633/100-136/100)/(136/100)) ≤
    29759/5000 := by
  have g : 15 ≤ (633/100:ℝ)/q := (le_div_iff₀ p).mpr (by linarith)
  have w := weak_exp g
  have t := mul_le_mul_of_nonneg_left w p.le
  have e := exp_pos (-((633/100)/q))
  unfold capA capB small
  rw [show (633/100:ℝ)-146/100=487/100 by norm_num,show (633/100:ℝ)-136/100=497/100 by norm_num]
  linarith only [w,t,e,u,first_exp,later_exp]

theorem convex_bound (d : Setup R p q μ) (e : Uniform μ)
    (y : ∀ t, 3 ≤ t → vertices μ t = t) :
    q * (opt R:ℝ) ≤ 29759/5000 := by
  refine close d.pos d.rich (a:=633/100) (by norm_num) (fun n b u => ?_)
  exact (convex_total d e y n (by norm_num) u
    (l:=146/100) (by norm_num) (by norm_num) (s:=136/100) (by norm_num)
    (by norm_num)).trans (sum_prices d.pos d.maxq)

/-- 任意有限凸位置候选上的加权半空间强网，允许零权候选。 -/
theorem weighted_convex [Fintype J] (pl : Atlas.Plane4)
    (h : ConvexTable R) (z : 0 < q) (r : Rich R p q) :
    q * (opt R:ℝ) < 744/125 := by
  by_cases m : opt R ≤ 12
  · obtain ⟨v,a,_⟩ := h
    exact ((seen_spatial a).weighted m z r).1.trans (by norm_num)
  obtain ⟨μ,i,d,e,y⟩ := extreme pl z r h (by omega)
  exact (convex_bound d e y).trans_lt (by norm_num)

end
end EpsNets3D.Transversals.Records.Large
