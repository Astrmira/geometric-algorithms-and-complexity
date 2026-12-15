module

public import EpsNetsAnalysis.Transversals.Blocks.Chord
public import Mathlib.MeasureTheory.Integral.Bochner.Basic
public import Mathlib.MeasureTheory.Integral.IntegrableOn

@[expose] public section

namespace EpsNets3D.Transversals.Blocks
noncomputable section
open scoped Classical
open Finset Real Filter Topology MeasureTheory

variable {V W A b t u : ℝ}
variable {Ω I : Type} [MeasurableSpace Ω] {μ : Measure Ω} [IsProbabilityMeasure μ]


variable {Y : Ω → ℝ}

theorem exp_integrable (h : Measurable Y) (g : ∀ x, Y x ≤ V) (p : 0 ≤ t) :
    Integrable (fun x => exp (t * Y x)) μ := by
  apply Integrable.of_bound (by fun_prop) (exp (t*V))
  exact Eventually.of_forall fun x => by
    rw [Real.norm_eq_abs,abs_of_pos (exp_pos _),exp_le_exp]
    exact mul_le_mul_of_nonneg_left (g x) p

theorem exp_integral (v : 0 < V) (h : Measurable Y) (l : ∀ x, 0 ≤ Y x)
    (g : ∀ x, Y x ≤ V) (a : (∫ x, Y x ∂μ) ≤ A) (p : 0 ≤ t) :
    (∫ x, exp (t * Y x) ∂μ) ≤ exp (((exp (t*V)-1)/V)*A) := by
  let c := (exp (t*V)-1)/V
  have b : 0 ≤ c := div_nonneg (sub_nonneg.mpr (one_le_exp_iff.mpr (by positivity))) v.le
  have y : Integrable Y μ := Integrable.of_bound h.aestronglyMeasurable V
    (Eventually.of_forall fun x => by rw [Real.norm_eq_abs,abs_of_nonneg (l x)];exact g x)
  calc
    _ ≤ ∫ x, 1 + c*Y x ∂μ :=
      integral_mono (exp_integrable h g p) ((integrable_const 1).add (y.const_mul c))
        (fun x => chord v (l x) (g x) t)
    _ = 1+c*(∫ x, Y x ∂μ) := by
      rw [integral_add (integrable_const _) (y.const_mul _),integral_const_mul]
      simp
    _ ≤ c*A+1 := by linarith only [mul_le_mul_of_nonneg_left a b]
    _ ≤ _ := add_one_le_exp _

end
end EpsNets3D.Transversals.Blocks
