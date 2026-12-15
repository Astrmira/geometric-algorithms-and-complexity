module

public import EpsNetsAnalysis.Transversals.Blocks.Summation
public import Mathlib.Analysis.PSeries
public import Mathlib.MeasureTheory.Measure.Real
public import Mathlib.MeasureTheory.OuterMeasure.BorelCantelli

@[expose] public section

namespace EpsNets3D.Transversals.Blocks
noncomputable section
open scoped Classical
open Finset Real Filter Topology MeasureTheory

variable {V W A b t u : ℝ}
variable {Ω I : Type} [MeasurableSpace Ω] {μ : Measure Ω} [IsProbabilityMeasure μ]


open scoped ENNReal

theorem rare_events {E : ℕ → Set Ω}
    (h : ∀ᶠ n : ℕ in atTop, μ.real (E n) ≤ 1/(n:ℝ)^2) :
    ∀ᵐ x ∂μ, ∀ᶠ n : ℕ in atTop, x ∉ E n := by
  have r : Summable (fun n => μ.real (E n)) :=
    Summable.of_norm_bounded_eventually_nat (Real.summable_one_div_nat_pow.mpr
      (by decide : 1 < (2:ℕ))) (by simpa [Real.norm_eq_abs,abs_of_nonneg measureReal_nonneg] using h)
  apply ae_eventually_notMem
  have z := ENNReal.ofReal_tsum_of_nonneg (fun n => measureReal_nonneg (μ:=μ) (s:=E n)) r
  have t : (∑' n,μ (E n)) = ∑' n,ENNReal.ofReal (μ.real (E n)) :=
    tsum_congr fun _ => (ofReal_measureReal (by finiteness)).symm
  rw [t,←z]
  exact ENNReal.ofReal_ne_top

/-- 不要求各窗口相互独立，允许指数多个起点和多项式多个截断参数。 -/
theorem simultaneous {C : ℝ} {k : ℕ} {b : ℕ → ℝ} {V : ℕ → I → ℝ}
    (c : 0 ≤ C) (S : ℕ → Finset I) (E : ℕ → I → Set Ω)
    (h : ∀ᶠ n : ℕ in atTop, 0 ≤ b n ∧
      ((S n).card:ℝ) ≤ (n:ℝ)^k * exp (n*b n) ∧ ∀ i ∈ S n, 0 < V n i ∧
      V n i ≤ C*(1+log n) ∧ μ.real (E n i) ≤ exp (-2*n/V n i-2*n*b n)) :
    ∀ᵐ x ∂μ, ∀ᶠ n in atTop, ∀ i ∈ S n, x ∉ E n i := by
  let B (n : ℕ) := ⋃ i ∈ S n,E n i
  have a : ∀ᶠ n : ℕ in atTop, μ.real (B n) ≤ 1/(n:ℝ)^2 := by
    filter_upwards [h,absorbs C c k,eventually_gt_atTop 0] with n u z p
    obtain ⟨j,w,y⟩ := u
    let t := (n:ℝ)^k * exp (n*b n)
    have t₀ : 0 < t := by unfold t; positivity
    calc
      _ ≤ ∑ i ∈ S n, μ.real (E n i) := measureReal_biUnion_finset_le _ _
      _ ≤ ∑ _i ∈ S n, 1/(n:ℝ)^2/t := by
        refine sum_le_sum fun i l => ?_
        obtain ⟨b₀,b₁,b₂⟩ := y i l
        exact b₂.trans ((le_div_iff₀ t₀).mpr (by rw [mul_comm];exact z _ _ j b₀ b₁))
      _ = ((S n).card:ℝ)*(1/(n:ℝ)^2/t) := by simp
      _ ≤ t*(1/(n:ℝ)^2/t) := mul_le_mul_of_nonneg_right w (by positivity)
      _ = _ := by field_simp
  filter_upwards [rare_events a] with x g
  simpa [B] using g

end
end EpsNets3D.Transversals.Blocks
