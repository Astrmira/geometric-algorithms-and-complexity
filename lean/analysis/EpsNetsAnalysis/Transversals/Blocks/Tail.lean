module

public import EpsNetsAnalysis.Transversals.Blocks.Integral
public import Mathlib.Probability.Moments.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Blocks
noncomputable section
open scoped Classical
open Finset Real Filter Topology MeasureTheory ProbabilityTheory

variable {V W A b t u : ℝ}
variable {Ω I : Type} [MeasurableSpace Ω] {μ : Measure Ω} [IsProbabilityMeasure μ]


/-- 不要求同分布，只要求同一个截断界和期望上界。 -/
theorem capped_tail (v : 0 < V) (z : 0 ≤ b) (r : 0 ≤ A)
    {Y : I → Ω → ℝ} (c : iIndepFun Y μ) (h : ∀ i, Measurable (Y i))
    (l : ∀ i x, 0 ≤ Y i x) (g : ∀ i x, Y i x ≤ V)
    (a : ∀ i, (∫ x, Y i x ∂μ) ≤ A) (S : Finset I) :
    μ.real {x | S.card * cap A V b ≤ ∑ i ∈ S,Y i x} ≤
      exp (-2 * S.card/V-2*S.card*b) := by
  let t := tilt V b
  have p : 0 < t := tilt_pos v z
  have q : Measurable (∑ i ∈ S,Y i) := by fun_prop
  have y (x) : (∑ i ∈ S,Y i) x ≤ S.card * V := by
    rw [Finset.sum_apply]
    exact (sum_le_sum (fun i _ => g i x)).trans_eq (by simp)
  have u := measure_ge_le_exp_mul_mgf (S.card * cap A V b) p.le
    (exp_integrable (μ:=μ) q y p.le)
  simp only [Finset.sum_apply] at u
  rw [c.mgf_sum h] at u
  let w := ((exp (t*V)-1)/V)*A
  have j : (∏ i ∈ S,mgf (Y i) μ t) ≤ exp w ^ S.card := by
    rw [←prod_const]
    exact prod_le_prod₀ (fun _ _ => mgf_nonneg) (fun i _ => exp_integral v (h i) (l i)
      (g i) (a i) p.le)
  refine u.trans ((mul_le_mul_of_nonneg_left j (exp_pos _).le).trans ?_)
  rw [←exp_nat_mul,←exp_add,exp_le_exp]
  unfold w t
  rw [show -2*(S.card:ℝ)/V-2*S.card*b = S.card*(-2/V-2*b) by ring]
  linarith only [mul_le_mul_of_nonneg_left (tilt_price v z r) (Nat.cast_nonneg (α:=ℝ) S.card)]

end
end EpsNets3D.Transversals.Blocks
