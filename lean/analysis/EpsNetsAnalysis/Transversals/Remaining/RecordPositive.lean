module

public import EpsNetsAnalysis.Transversals.Remaining.RecordEstimate
public import EpsNetsAnalysis.Transversals.Remaining.RecordAudit

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open MeasureTheory
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {U : ℕ → ℝ} {p : Plan}

theorem ct_adjust (p : Plan) : Continuous p.adjust :=
  (total_cts p.ramps (fun a x => (a.2:ℝ)/1000000 * ramp p.n a.1 x)
    (fun a => continuous_const.mul (ct_ramp p.n a.1))).add
  (total_cts p.depths (fun a x => (a.2.2:ℝ)/1000000 * depth a.1 a.2.1 x)
    (fun a => continuous_const.mul (ct_depth a.1 a.2.1)))

theorem Supported.summed {ι : Type} (h : Supported μ) (L : List ι) (c : ι → ℝ)
    (g : ι → ℝ → ℝ) (v : ∀ i, Continuous (g i)) (cw : ∀ i, 0 ≤ c i)
    (w : ∀ i ∈ L, 0 ≤ avg μ (g i)) :
    0 ≤ avg μ (fun x => Records.total L (fun i => c i*g i x)) := by
  rw [h.total L (fun i x => c i*g i x) (fun i => continuous_const.mul (v i))]
  refine total_nn _ (fun i a => ?_)
  rw [avg_scale]
  exact mul_nonneg (cw i) (w i a)

theorem Envelope.adjust_nn (h : Envelope μ p.q U) (k : p.legal = true) :
    0 ≤ avg μ p.adjust := by
  obtain ⟨s,_,r,d⟩ := Plan.parts k
  obtain ⟨_,_,_,_,_,e,_⟩ := s
  have a := h.support.summed p.ramps (fun i => (i.2:ℝ)/1000000)
    (fun i => ramp p.n i.1) (fun i => ct_ramp _ _) (fun i => by positivity)
    (fun i w => h.dist _ _ e (r i w))
  have b := h.support.summed p.depths (fun i => (i.2.2:ℝ)/1000000)
    (fun i => depth i.1 i.2.1) (fun i => ct_depth _ _) (fun i => by positivity)
    (fun i w => h.deep _ _ (d i w))
  unfold Plan.adjust
  rw [h.support.add (total_cts p.ramps (fun i x => (i.2:ℝ)/1000000 * ramp p.n i.1 x) (fun i => continuous_const.mul (ct_ramp p.n i.1)))
    (total_cts p.depths (fun i x => (i.2.2:ℝ)/1000000 * depth i.1 i.2.1 x) (fun i => continuous_const.mul (ct_depth i.1 i.2.1)))]
  exact add_nonneg a b

def Plan.bills (p : Plan) (t : ℕ) (x : ℝ) :=
  p.cost t * weighted t p.n p.q (p.row t) x
theorem ct_bills (p : Plan) (t : ℕ) : Continuous (p.bills t) :=
  continuous_const.mul (ct_weighted _ _ _ _)
theorem ct_base (p : Plan) : Continuous p.base :=
  ((ct_charge p.m).sub continuous_const).add (total_cts p.times p.bills (ct_bills p))

theorem Envelope.base_nn (h : Envelope μ p.q U) (k : p.legal = true)
    (bill : (p.K:ℝ) ≤ avg μ (charge p.m) + total p.times (fun t => p.cost t * U t)) :
    0 ≤ avg μ p.base := by
  have a : total p.times (fun t => p.cost t * U t) ≤ total p.times (fun t => avg μ (p.bills t)) := by
    apply total_le
    intro t b
    unfold Plan.bills
    rw [avg_scale]
    exact mul_le_mul_of_nonneg_left (h.weighted_le k b) (Plan.cost_nn k _)
  change 0 ≤ avg μ (fun x => (charge p.m x - p.K) + total p.times (fun t => p.bills t x))
  rw [h.support.add (f:=fun x => charge p.m x - (p.K:ℝ)) ((ct_charge p.m).sub continuous_const) (total_cts p.times p.bills (ct_bills p)),
    h.support.sub (ct_charge p.m) continuous_const,avg_const,h.support.total _ _ (ct_bills p)]
  linarith

end
end EpsNets3D.Transversals.Records
