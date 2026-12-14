module

public import EpsNetsAnalysis.Transversals.Remaining.MomOrder

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}
open MeasureTheory
variable {μ : Measure ℝ} {v : Cloud I} {b : Frame v} {q : ℝ} {t : ℕ} {f g : ℝ → ℝ}

variable [IsProbabilityMeasure μ]

theorem Samples.anchors (s : Samples v b p μ) (gp : Regular v) (eu : Euler3)
    (sup : Supported μ) (e : Fits R v) (l : Rich R p q) (lo : q ∈ Set.Icc (0:ℝ) 1)
    (ht : 5 ≤ t) (c : Continuous f) (u : ∀ z ∈ Set.Icc (0:ℝ) 1, 0 ≤ f z) :
    usefulMass R p t * wedge f q ≤ avg μ (beta t f) := by
  have a (ε : ℝ) (r : 0 < ε) :
      usefulMass R p t * wedge f q ≤
        avg μ (beta t f) + (2*ε) * avg μ (beta t (fun _ => 1)) := by
    obtain ⟨P,h⟩ := exists_polynomial_near_of_continuousOn 0 1 f c.continuousOn ε r
    let Q := P + Polynomial.C ε
    have z (x) (t : x ∈ Set.Icc (0:ℝ) 1) :
        f x ≤ Q.eval x ∧ Q.eval x ≤ f x + 2*ε := by
      simp only [Q,Polynomial.eval_add,Polynomial.eval_C]
      constructor <;> linarith [abs_lt.mp (h x t)]
    have p0 := s.polynomial gp eu sup q ht (by omega) Q
    have y := p0.compare e l lo.1 Q.continuous (fun x d => (u x d).trans (z x d).1)
    apply le_trans (mul_le_mul_of_nonneg_left
      (wedge_le c Q.continuous (fun x r0 => (z x r0).1) lo) (useful_nn R p t))
    refine y.trans ?_
    rw [← sup.offset c t]
    exact sup.beta_le (by omega) Q.continuous (c.add continuous_const) (fun x d => (z x d).2)
  have d : Tendsto (fun ε : ℝ =>
      avg μ (beta t f) + (2*ε) * avg μ (beta t (fun _ => 1))) (𝓝[>] 0)
      (𝓝 (avg μ (beta t f))) := by
    have g : Continuous (fun ε : ℝ =>
      avg μ (beta t f) + (2*ε) * avg μ (beta t (fun _ => 1))) := by fun_prop
    simpa [ContinuousWithinAt] using g.continuousWithinAt (x:=0) (s:=Set.Ioi 0)
  exact ge_of_tendsto d ((show ∀ᶠ ε : ℝ in 𝓝[>] 0, 0 < ε from self_mem_nhdsWithin).mono a)

end
end EpsNets3D.Transversals.Records
