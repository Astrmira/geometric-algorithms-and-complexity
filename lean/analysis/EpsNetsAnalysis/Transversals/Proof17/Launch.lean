module

public import EpsNetsAnalysis.Transversals.Proof17.Twelve

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

theorem copy_price (pl : Atlas.Plane4) (p : Law I) (R : I → J → Prop) {n : ℕ}
    (w : Copies I n → Space 3) (g : General w univ) (s : SeenBy (liftHits R Prod.fst) w)
    (m : ℕ) (lo : 1 ≤ m) :
    paid R p m ≤ init m (fixedHeights (divided p n) w) (usefulMass R p) := by
  have l := divided_splits p n
  refine (l.paid_le R m).trans ?_
  rw [show usefulMass R p = usefulMass (liftHits R Prod.fst) (divided p n)
    from funext (fun t => (l.useful R t).symm)]
  obtain _|m := m
  · omega
  exact (s.shell (general_injective g)).average _ (fun _ => Atlas.prune pl g s (exposed ..))

theorem low_hull (μ : Measure ℝ) [IsProbabilityMeasure μ] (m : ℕ) (h : m ≤ 3) :
    vertices μ m = if m = 3 then 3 else 2 := by
  have r : hull m = fun _ => if m = 3 then 3 else 2 := by
    ext x
    interval_cases m <;> norm_num [hull,facet,IntervalCheck.basis,Nat.choose]
  rw [vertices,r,avg_const]

theorem first_draws (μ : Measure ℝ) [IsProbabilityMeasure μ] (R : I → J → Prop) (p : Law I)
    (m : ℕ) (h : m ≤ 4) :
    paid R p m ≤ init m (vertices μ) (usefulMass R p) := by
  have n := useful_nn R p (m-1)
  have l := paid_budget R p m
  have a := paid_budget R p (m-1)
  have b := paid_step R p (m-1)
  have y := useful_one R p (m-1)
  unfold init
  interval_cases m <;>
    norm_num [low_hull μ 0 (by decide),low_hull μ 1 (by decide),low_hull μ 2 (by decide),
      low_hull μ 3 (by decide)] at * <;> linarith

theorem beginning [IsProbabilityMeasure μ] (pl : Atlas.Plane4)
    {w : Cloud I} {b : Frame w} (f : Fits R w) (g : Regular w) (h : Samples w b p μ) (m : ℕ) :
    paid R p m ≤ init m (vertices μ) (usefulMass R p) := by
  by_cases k : m ≤ 4
  · exact first_draws μ R p m k
  have a := h.height_all g Fan.euler m (by omega)
  have c := h.height_all g Fan.euler (m-1) (by omega)
  have e : Tendsto (fun n => init m (fixedHeights (divided p n) (w n)) (usefulMass R p))
      rising (𝓝 (init m (vertices μ) (usefulMass R p))) :=
    (((a.const_mul (4-(m:ℝ))).add (c.const_mul (m:ℝ))).add_const _).div_const 4
  exact ge_of_tendsto e (Eventually.of_forall fun n =>
    copy_price pl p R (w n) (g n) (f n).1 m (by omega))

end
end EpsNets3D.Transversals.Records.Large
