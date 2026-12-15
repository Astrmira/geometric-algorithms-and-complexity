module

public import EpsNetsAnalysis.Transversals.Remaining.LayerLoss

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}
open MeasureTheory
variable {μ : Measure ℝ} {v : Cloud I} {b : Frame v} {q : ℝ} {t : ℕ} {f g : ℝ → ℝ}

variable [IsProbabilityMeasure μ]
def expectations (μ : Measure ℝ) (m i : ℕ) := avg μ (facet m i)
def meanLayer (p : Law I) (b : Frame v) (m n i : ℕ) :=
  (iid (divided p n) (Fin m)).avg (fun x => facets (b n) x i)

omit [IsProbabilityMeasure μ] in
theorem Samples.means (s : Samples v b p μ) (m i : ℕ) :
    Tendsto (fun n => meanLayer p b m n i) rising (𝓝 (expectations μ m i)) := by
  have h := s.faces (Fin m) i
  rw [Fintype.card_fin] at h
  exact h

omit [IsProbabilityMeasure μ] in
theorem Samples.loss_mean (s : Samples v b p μ) (m r : ℕ) :
    Tendsto (fun n => loss m (meanLayer p b m n) r) rising (𝓝 (loss m (expectations μ m) r)) :=
  tendsto_finsetSum _ fun i _ => tendsto_const_nhds.sub (s.means m i)

omit [IsProbabilityMeasure μ] in
theorem Samples.loss_limit (s : Samples v b p μ) (m r : ℕ) :
    Tendsto (fun n => (iid (divided p n) (Fin m)).avg
      (fun x => loss m (facets (b n) x) r)) rising (𝓝 (loss m (expectations μ m) r)) := by
  simp only [loss,Law.avg_sum,Law.avg_sub,Law.avg_const]
  exact s.loss_mean m r

omit [IsProbabilityMeasure μ] in
theorem Samples.charge_limit (s : Samples v b p μ) (m r : ℕ) :
    Tendsto (fun n => (iid (divided p n) (Fin m)).avg
      (fun x => charge2 m (facets (b n) x) r)) rising
      (𝓝 (charge2 m (expectations μ m) r)) := by
  have h : Tendsto (fun n => charge2 m (meanLayer p b m n) r) rising
      (𝓝 (charge2 m (expectations μ m) r)) :=
    ((s.means m r).sub tendsto_const_nhds).add (tendsto_finsetSum _
      fun i _ => (s.loss_mean m i).const_mul (factor2 i))
  simp only [charge2,loss,Law.avg_add,Law.avg_sum,Law.avg_mul,Law.avg_sub,Law.avg_const]
  exact h

theorem Supported.depth_mean (s : Supported μ) (m r : ℕ) :
    avg μ (depth m r) = charge2 m (expectations μ m) r / cap m r := by
  let f := fun j x => factor2 j * deficit m j x
  have k j : Continuous (f j) := continuous_const.mul (ct_deficit ..)
  let L := List.range (r+1)
  unfold depth
  rw [avg_div]
  change avg μ (fun x => facet m r x - (cap m r:ℝ) + Records.total L (fun j => f j x)) / (cap m r:ℝ) = _
  rw [s.add (f:=fun x => facet m r x - (cap m r:ℝ)) (g:=fun x => Records.total L (fun j => f j x))
    ((ct_facet ..).sub continuous_const) (total_cts L f k),
    s.sub (ct_facet ..) continuous_const,avg_const,s.total L f k,total_range]
  simp only [f,avg_scale,s.prefix]
  rfl

end
end EpsNets3D.Transversals.Records
