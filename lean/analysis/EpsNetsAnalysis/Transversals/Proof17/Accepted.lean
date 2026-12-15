module

public import EpsNetsAnalysis.Transversals.Proof17.LevelsTable

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

set_option maxHeartbeats 50000000 in
set_option maxRecDepth 24000 in
theorem all_accepted : (List.range 160).all accepted = true := by
  decide +kernel

theorem coeff_bound {i : ℕ} (h : i < 160) {x : ℝ} (l : 0 ≤ x) (r : x ≤ 1) :
    (difference i).val x ≤ 0 := by
  have u : certify (2^1024) 48 (difference i) = true :=
    List.all_eq_true.mp all_accepted i (List.mem_range.mpr h)
  obtain ⟨c,e,b⟩ := certify_sound u 0
  simpa only [← b,add_zero] using IntervalCheck.upper l r e

end
end EpsNets3D.Transversals.Records.Large
