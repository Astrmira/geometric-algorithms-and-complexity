module

public import EpsNetsAnalysis.Transversals.Proof17.Finish

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

def haze (s x : ℝ) := 2/s^2*(s*x+2)*exp (-s*x)

theorem density_nn (t : ℕ) (u : x ∈ Set.Icc (0:ℝ) 1) : 0 ≤ density t x := by
  have a := u.1
  have b := sub_nonneg.mpr u.2
  unfold density
  positivity

theorem density_shift (a : 0 < s) (t : ℕ) (x : ℝ) :
    wt s t * density t x =
    2/s^2 * (wt s (t+2) * (x * jet 1 x (t+2) + 2 * jet 0 x (t+2))) := by
  unfold wt density jet
  simp only [Nat.descFactorial_zero,Nat.descFactorial_one,
    show t+2-1=t+1 by omega,Nat.sub_zero,factR_step]
  rw [pow_succ s (t+1),pow_succ s t,pow_succ (1-x) (t+1)]
  push_cast
  have := factR_pos t
  field_simp
  ring

theorem jet_nn (h : x ≤ 1) (k t : ℕ) : 0 ≤ jet k x t :=
  mul_nonneg (Nat.cast_nonneg _) (pow_nonneg (sub_nonneg.mpr h) _)

theorem mix_density (n : ℕ) (a : 0 < s) (u : x ∈ Set.Icc (0:ℝ) 1) :
    mix n s (fun t => density t x) ≤ haze s x := by
  let g (i) := x * jet 1 x i + 2 * jet 0 x i
  have b : ∀ i, 0 ≤ g i := fun i => add_nonneg (mul_nonneg u.1 (jet_nn u.2 ..))
    (mul_nonneg (by norm_num) (jet_nn u.2 ..))
  have r : mix n s (fun t => density t x) ≤ 2/s^2 * mix (2+n) s g := by
    unfold mix
    simp_rw [density_shift a]
    rw [← mul_sum,sum_range_add (n:=2)]
    refine mul_le_mul_of_nonneg_left (le_add_of_nonneg_of_le ?_ ?_) (by positivity)
    · exact sum_nonneg fun i _ => mul_nonneg (wt_nn a.le _) (b i)
    exact le_of_eq (sum_congr rfl fun t _ => by rw [Nat.add_comm 2])
  unfold g at r
  rw [mix_add,mix_scale,mix_scale] at r
  have y := add_le_add (mul_le_mul_of_nonneg_left (mix_jet (2+n) 1 a.le u.2) u.1)
    (mul_le_mul_of_nonneg_left (mix_jet (2+n) 0 a.le u.2) (show (0:ℝ) ≤ 2 by norm_num))
  unfold haze
  exact r.trans ((mul_le_mul_of_nonneg_left y (show 0 ≤ 2/s^2 by positivity)).trans_eq
    (by ring))

theorem bulk_le (n : ℕ) (a : 0 < s) (c : Continuous f)
    (g : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) :
    mix n s (fun t => bulk t f) ≤ zeroth (fun x => haze s x * f x) 1 := by
  let w := fun i x => wt s i * (density i x * f x)
  have d (i) : Continuous (w i) := continuous_const.mul ((density_ct _).mul c)
  have p : Continuous (fun x => ∑ i ∈ range n, w i x) := continuous_finsetSum _ fun i _ => d i
  have y : Continuous (fun x => haze s x * f x) := by unfold haze;fun_prop
  unfold mix bulk zeroth
  simp_rw [← intervalIntegral.integral_const_mul]
  rw [← intervalIntegral.integral_finsetSum (f:=w) (fun i _ => (d i).intervalIntegrable _ _)]
  apply intervalIntegral.integral_mono_on zero_le_one (p.intervalIntegrable _ _) (y.intervalIntegrable _ _)
  intro x h
  simp only [w,← mul_assoc,← sum_mul]
  exact mul_le_mul_of_nonneg_right (mix_density n a h) (g x h)

end
end EpsNets3D.Transversals.Records.Large
