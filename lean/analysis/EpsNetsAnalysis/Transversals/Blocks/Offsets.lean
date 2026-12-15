module

public import EpsNetsAnalysis.Transversals.Blocks.Tail
public import EpsNetsAnalysis.Transversals.Blocks.Eventual

@[expose] public section

namespace EpsNets3D.Transversals.Blocks
noncomputable section
open scoped Classical
open Finset Real Filter Topology MeasureTheory ProbabilityTheory

variable {V W A b t u : ℝ}
variable {Ω I : Type} [MeasurableSpace Ω] {μ : Measure Ω} [IsProbabilityMeasure μ]


/-- 同一事件统一控制所有允许的起点、截断参数和门槛。 -/
theorem windows {C : ℝ} {k : ℕ} {b : ℕ → ℝ} {V : ℕ → I → ℝ}
    (c : 0 ≤ C) (r : 0 ≤ A) (S : ℕ → Finset I)
    (Y : ℕ → I → ℕ → Ω → ℝ)
    (h : ∀ᶠ n : ℕ in atTop, 0 ≤ b n ∧
      ((S n).card:ℝ) ≤ (n:ℝ)^k * exp (n*b n) ∧ ∀ i ∈ S n, 0 < V n i ∧
      V n i ≤ C*(1+log n) ∧ iIndepFun (Y n i) μ ∧ (∀ j, Measurable (Y n i j)) ∧
      (∀ j x, 0 ≤ Y n i j x) ∧ (∀ j x, Y n i j x ≤ V n i) ∧
      ∀ j, (∫ x, Y n i j x ∂μ) ≤ A) :
    ∀ᵐ x ∂μ, ∀ᶠ n in atTop, ∀ i ∈ S n,
      ∑ j ∈ range n, Y n i j x < n * cap A (V n i) (b n) := by
  let E (n : ℕ) (i : I) := {x | n * cap A (V n i) (b n) ≤ ∑ j ∈ range n, Y n i j x}
  have m : ∀ᵐ x ∂μ, ∀ᶠ n in atTop, ∀ i ∈ S n, x ∉ E n i := by
    apply simultaneous (k:=k) (b:=b) (V:=V) c
    filter_upwards [h] with n j
    obtain ⟨u,w,q⟩ := j
    refine ⟨u,w,fun i t => ?_⟩
    obtain ⟨a,l,y,m,f,j,e⟩ := q i t
    refine ⟨a,l,?_⟩
    simpa [E] using capped_tail a u r y m f j e (range n)
  simpa [E] using m

end
end EpsNets3D.Transversals.Blocks
