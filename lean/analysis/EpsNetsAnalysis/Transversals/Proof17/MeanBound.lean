module

public import EpsNetsAnalysis.Transversals.Proof17.HalfLaw

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

theorem roof_change (h : 0 < q) :
    (∫ x in (0:ℝ)..1/2, scale3 x * zoom q roof x) =
    12*q^2*((∫ z in (0:ℝ)..(1/2)/q, z * roof z) -
      q*(∫ z in (0:ℝ)..(1/2)/q, z^2 * roof z)) := by
  let m := fun z => z * roof z - q*(z^2 * roof z)
  have e : (fun x => scale3 x * zoom q roof x) = fun x => 12*q * m (x/q) := by
    ext x
    unfold scale3 zoom m
    field_simp
  have a : Continuous (fun z => z*roof z) := continuous_id'.fun_mul roof_ct
  have b : Continuous (fun z => q*(z^2 * roof z)) :=
    ((continuous_id'.fun_pow 2).fun_mul roof_ct).const_mul q
  rw [e,intervalIntegral.integral_const_mul,intervalIntegral.integral_comp_div m h.ne',
    zero_div,smul_eq_mul]
  unfold m
  rw [intervalIntegral.integral_sub (a.intervalIntegrable _ _) (b.intervalIntegrable _ _),
    intervalIntegral.integral_const_mul]
  ring

theorem roof_bound (s : Supported μ) (sh : ShallowLaw μ) (p : 0 < q) (u : q ≤ 61/150) :
    mean μ q roof ≤ 5989/1000 - (209/100)*q := by
  have l : 98/80 ≤ (1/2)/q := (le_div_iff₀ p).mpr (by linarith)
  have c : Continuous (zoom q roof) := roof_ct.comp (continuous_id.div_const _)
  have a : Antitone (zoom q roof) := fun _ _ e => roof_down (div_le_div_of_nonneg_right e p.le)
  have t := twins_bound s sh a c
  rw [roof_change p,zoom] at t
  have w := large_bound l
  field_simp at w
  rw [← div_div] at w
  have b := sub_le_sub (one_bound (z:=(1/2)/q) (by positivity))
    (mul_le_mul_of_nonneg_left (two_bound l) p.le)
  have y := mul_le_mul_of_nonneg_left b (show 0 ≤ 12*q^2 by positivity)
  rw [mean,one_div,inv_mul_le_iff₀ (by positivity)]
  linarith only [w,t,y]

end
end EpsNets3D.Transversals.Records.Large
