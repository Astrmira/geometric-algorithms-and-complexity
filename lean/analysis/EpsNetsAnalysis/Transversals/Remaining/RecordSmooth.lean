module

public import EpsNetsAnalysis.Transversals.Remaining.RecordPlan

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

theorem ct_facet (m j : ℕ) : Continuous (facet m j) := by
  unfold facet basis;fun_prop

theorem ct_hull (m : ℕ) : Continuous (hull m) := by
  unfold hull facet basis;fun_prop

theorem ct_charge (m : ℕ) : Continuous (charge m) := by
  unfold charge hull facet basis;fun_prop

theorem ct_ramp (n j : ℕ) : Continuous (ramp n j) := by
  unfold ramp gate;fun_prop

theorem ct_tent (t n j : ℕ) : Continuous (tentPoint t n j) := by
  unfold tentPoint atom height moment area gate
  fun_prop

theorem ct_numerator (t n j : ℕ) : Continuous (numerator t n j) := by
  exact (continuous_const.add (ct_tent t n j)).add
    ((ct_tent t n j).comp (continuous_const.sub continuous_id))

theorem ct_factor (t n j : ℕ) (q : ℝ) : Continuous (factor t n j q) :=
  (ct_numerator t n j).div_const _

end
end EpsNets3D.Transversals.Records
