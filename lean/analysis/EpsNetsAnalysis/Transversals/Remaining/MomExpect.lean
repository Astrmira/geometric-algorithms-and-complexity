module

public import EpsNetsAnalysis.Transversals.Remaining.MomFunctional
public import EpsNetsAnalysis.Transversals.Remaining.MomPower

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable {t : ℕ}

theorem functional_power (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (r : ℕ) :
    functional w p q h (fun z => z^r) =
      trials w p q h (fun D => D.race p (r+2))/(((r:ℝ)+1)*(r+2)) := by
  rw [functional,bonus_expansion]
  have a : wedge (fun x => x^r) = fun z => (((r:ℝ)+1)*(r+2))⁻¹ * z^(r+2) := by
    ext z
    rw [wedge_pow,div_eq_inv_mul]
  have b : zeroth (fun x => x^r) = fun z => ((r:ℝ)+1)⁻¹ * z^(r+1) := by
    ext z
    rw [zeroth_pow,div_eq_inv_mul]
  rw [a,b,bonus_scale,bonus_scale]
  field_simp

open MeasureTheory
variable {v : Cloud I} {b : Frame v} {μ : Measure ℝ}

theorem Samples.power (s : Samples v b p μ) (gp : Regular v) (eu : Euler3)
    (q : ℝ) (ht : 2 ≤ t) (h : 0 < t) (r : ℕ) :
    Tendsto (fun n => functional (v n) (divided p n) q h (fun z => z^r)) rising
      (𝓝 (avg μ (profile t (r+3)) / (((r:ℝ)+1)*(r+2)))) := by
  simp only [functional_power]
  exact (s.race gp eu q ht h r).div_const _

end
end EpsNets3D.Transversals.Records
