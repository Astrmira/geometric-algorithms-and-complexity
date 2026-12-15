module

public import EpsNetsAnalysis.Transversals.Remaining.TentValues
public import EpsNetsAnalysis.Transversals.Remaining.TentTerm
public import EpsNetsAnalysis.Transversals.Remaining.MomCompare

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open MeasureTheory
variable {μ : Measure ℝ} {v : Cloud I} {b : Frame v} {q : ℝ} {t n j : ℕ}

theorem tent_eval (t : ℕ) (hj : 0 < j) (hi : j < n) (x : ℝ) (l : 0 ≤ x) :
    pairTerm t (canopy n j) x = tentPoint t n j x := by
  obtain ⟨_,e,a,d⟩ := canopy_values (show 0 < n by omega) hj l
  rw [pairTerm,e,a,d]
  rfl

theorem tent_denom (hj : 0 < j) (hi : j < n) (l : 0 ≤ q) :
    wedge (canopy n j) q = denominator n j q := by
  obtain ⟨_,_,a,d⟩ := canopy_values (show 0 < n by omega) hj l
  rw [wedge,a,d]
  rfl

theorem Supported.tent (sup : Supported μ) (t : ℕ) (hj : 0 < j) (hi : j < n) :
    avg μ (beta t (canopy n j)) = avg μ (numerator t n j) := by
  apply integral_congr_ae
  filter_upwards [sup] with x h
  rw [beta,bulk_tent t hi,tent_eval t hj hi x h.1,
    tent_eval t hj hi (1-x) (sub_nonneg.mpr (h.2.trans (by norm_num)))]
  rfl

theorem Samples.tent [IsProbabilityMeasure μ] (s : Samples v b p μ) (gp : Regular v) (eu : Euler3)
    (sup : Supported μ) (e : Fits R v) (l : Rich R p q) (lo : q ∈ Set.Icc (0:ℝ) 1)
    (ht : 5 ≤ t) (hj : 0 < j) (hi : j < n) :
    usefulMass R p t * denominator n j q ≤ avg μ (numerator t n j) := by
  rw [← sup.tent t hj hi,← tent_denom hj hi lo.1]
  exact s.anchors (t:=t) gp eu sup e l lo (by omega) (canopy_ct _ _)
    (fun _ r => (canopy_values (show 0 < n by omega) hj r.1).1)

end
end EpsNets3D.Transversals.Records
