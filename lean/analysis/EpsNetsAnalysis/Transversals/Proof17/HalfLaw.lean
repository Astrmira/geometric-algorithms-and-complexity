module

public import EpsNetsAnalysis.Transversals.Proof17.EndCosts

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

theorem half_mass : (∫ x in (0:ℝ)..1/2, scale3 x) = 1 := by
  have e : scale3 = fun x : ℝ => x^1*12-x^2*12 := by ext x;unfold scale3;ring
  rw [e,intervalIntegral.integral_sub
    (((continuous_id'.fun_pow 1).mul_const _).intervalIntegrable _ _)
    (((continuous_id'.fun_pow 2).mul_const _).intervalIntegrable _ _),
    intervalIntegral.integral_mul_const,intervalIntegral.integral_mul_const,integral_pow,integral_pow]
  norm_num

def clipped (f : ℝ → ℝ) (x : ℝ) := max 0 (f x-f (1/2))

theorem clipped_zero (a : Antitone f) (x : ℝ) (u : 1/2 ≤ x) : clipped f x = 0 :=
  max_eq_left (sub_nonpos.mpr (a u))

theorem clipped_area (a : Antitone f) (c : Continuous f) :
    bench (clipped f) = (∫ x in (0:ℝ)..1/2, scale3 x*f x) - f (1/2) := by
  have k : Continuous (clipped f) := by unfold clipped;fun_prop
  have u : Continuous (fun x => scale3 x * clipped f x) := scale3_ct.mul k
  have e : (∫ x in (1/2:ℝ)..1, scale3 x * clipped f x) = 0 := by
    rw [← intervalIntegral.integral_zero (a:=1/2) (b:=1) (μ:=volume)]
    apply intervalIntegral.integral_congr
    rw [Set.uIcc_of_le (by norm_num)]
    intro x h
    simp [clipped_zero a x h.1]
  rw [bench,zeroth,← intervalIntegral.integral_add_adjacent_intervals
    (u.intervalIntegrable 0 (1/2)) (u.intervalIntegrable _ _),e,add_zero]
  have t : f (1/2) = ∫ x in (0:ℝ)..1/2, scale3 x * f (1/2) := by
    rw [intervalIntegral.integral_mul_const,half_mass,one_mul]
  conv_rhs => rhs; rw [t]
  rw [← intervalIntegral.integral_sub ((scale3_ct.fun_mul c).intervalIntegrable _ _)
      ((scale3_ct.mul_const _).intervalIntegrable _ _)]
  apply intervalIntegral.integral_congr
  rw [Set.uIcc_of_le (by norm_num)]
  intro x h
  simp only [clipped,max_eq_right (sub_nonneg.mpr (a h.2)),mul_sub]

theorem twins_bound (s : Supported μ) (sh : ShallowLaw μ) (a : Antitone f) (c : Continuous f) :
    twins μ f ≤ (∫ x in (0:ℝ)..1/2, scale3 x*f x) + f (1/2) := by
  have k : Continuous (clipped f) := by unfold clipped;fun_prop
  have h : Antitone (clipped f) := fun _ _ e => max_le_max le_rfl (sub_le_sub (a e) le_rfl)
  have t := s.test_bound sh h (clipped_zero a) k
  rw [clipped_area a c] at t
  have w : twins μ f ≤ avg μ (fun x => clipped f x + 2*f (1/2)) := by
    apply integral_mono_ae (s.finite (twins_ct c)) (s.finite (k.add continuous_const))
    filter_upwards [s] with x u
    have y := a (show 1/2 ≤ 1-x by linarith [u.2])
    have m : f x - f (1/2) ≤ clipped f x := le_max_right _ _
    simp only [Pi.add_apply]
    linarith
  rw [s.add k continuous_const,avg_const] at w
  linarith

end
end EpsNets3D.Transversals.Records.Large
