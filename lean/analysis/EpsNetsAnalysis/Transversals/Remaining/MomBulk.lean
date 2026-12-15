module

public import EpsNetsAnalysis.Transversals.Remaining.MomChoose
public import EpsNetsAnalysis.Transversals.Remaining.MomBeta

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

theorem bulk_eq (r t : ℕ) :
    bulk t (fun x => x^r) = 2/(((t:ℝ)+1)*(t+2)) *
      ((t:ℝ)*eulerMass (r+1) (t+1) + 2*eulerMass r (t+1)) := by
  have a (x : ℝ) : density t x * x^r = 2/(((t:ℝ)+1)*(t+2)) *
      ((t:ℝ)*kernelPower (r+1) (t+1) x + 2*kernelPower r (t+1) x) := by
    unfold density kernelPower
    ring
  unfold bulk
  simp_rw [a]
  rw [zeroth_scale,zeroth_add (f:=fun x => (t:ℝ)*kernelPower (r+1) (t+1) x)
    (g:=fun x => 2*kernelPower r (t+1) x)
    (continuous_const.mul (power_ct ..)) (continuous_const.mul (power_ct ..)),
    zeroth_scale,zeroth_scale]
  rfl

theorem bulk_pow (r t : ℕ) :
    bulk t (fun x => x^r) =
      2 / ((r+3+t).choose (r+3):ℝ) / (((r:ℝ)+1)*(r+2)) := by
  rw [bulk_eq,euler_mass,euler_mass,chooseR _ _ t rfl,
    show r+1+(t+1)+1 = r+t+2+1 by omega,show r+(t+1)+1 = r+t+2 by omega,
    show r+3+t = r+t+2+1 by omega,factR_step (r+t+2),factR_step t,
    factR_step (r+2),factR_step (r+1),factR_step r]
  push_cast
  have := factR_pos r
  have := factR_pos t
  have := factR_pos (r+t+2)
  field_simp
  ring

end
end EpsNets3D.Transversals.Records
