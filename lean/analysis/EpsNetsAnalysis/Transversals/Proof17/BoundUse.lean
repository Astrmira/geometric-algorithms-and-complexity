module

public import EpsNetsAnalysis.Transversals.Proof17.Filtered

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}
  {a b l s : ℝ}
open Real
variable [IsProbabilityMeasure μ]

def Traces (U : ℕ → ℝ) (μ : Measure ℝ) (q : ℝ) :=
  ∀ t, 2 ≤ t → ∀ f : ℝ → ℝ, Continuous f → (∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) →
    U t * wedge f q ≤ avg μ (beta t f)

theorem anchor (h : Supported μ) (r : Traces (usefulMass R p) μ q) (b : q ∈ Set.Icc (0:ℝ) 1)
    (c : Continuous f) (d : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) (t : ℕ) :
    usefulMass R p t * wedge f q ≤
      wedge f q * tiny t + bulk t f + twins μ (terms t f) := by
  by_cases u : 2 ≤ t
  · have e : beta t f = fun x => bulk t f + (terms t f x + terms t f (1-x)) := by
      ext x;rw [beta,terms_eq u,terms_eq u,add_assoc]
    have g := r t u f c d
    rw [e,h.add (f:=fun _ => bulk t f) continuous_const (twins_ct (terms_ct t c)),avg_const] at g
    simpa [twins,tiny,not_lt.mpr u] using g
  have k : 0 ≤ bulk t f := intervalIntegral.integral_nonneg zero_le_one
    fun x l => mul_nonneg (density_nn _ l) (d _ l)
  have y : 0 ≤ twins μ (terms t f) := by
    apply integral_nonneg_of_ae
    filter_upwards [h] with x e
    exact add_nonneg (terms_nn t c d ⟨e.1,by linarith [e.2]⟩)
      (terms_nn t c d ⟨by linarith [e.2],by linarith [e.1]⟩)
  have z := mul_le_mul_of_nonneg_right (useful_one R p t) (wedge_nn c d b)
  rw [tiny,ite_eq_left (lt_of_not_ge u)]
  linarith

theorem damp (h : Supported μ) (r : Traces (usefulMass R p) μ q) (b : q ∈ Set.Icc (0:ℝ) 1)
    (c : Continuous f) (d : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) (n : ℕ) (p0 : 0 < s) :
    mix n s (usefulMass R p) * wedge f q ≤ wedge f q * (exp (-s)*(1+s)) +
      zeroth (fun x => haze s x * f x) 1 + (1/12:ℝ) * twins μ (profileAt s f) := by
  have l := mix_le n p0.le (anchor h r b c d)
  rw [mix_add,mix_add,mix_scale] at l
  rw [mul_comm,← mix_scale]
  simp_rw [mul_comm (wedge f q) (usefulMass _ _ _)]
  exact l.trans (add_le_add (add_le_add
    (mul_le_mul_of_nonneg_left (tiny_mix _ p0) (wedge_nn c d b))
    (bulk_le _ p0 c d)) (mix_terms h _ p0 c d))

end
end EpsNets3D.Transversals.Records.Large
