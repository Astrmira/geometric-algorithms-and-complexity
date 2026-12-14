module

public import EpsNetsAnalysis.Transversals.Remaining.MomExpect
public import EpsNetsAnalysis.Transversals.Remaining.MomPair
public import Mathlib.Topology.ContinuousMap.Weierstrass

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

def Passes (v : Cloud I) (p : Law I) (q : ℝ) (h : 0 < t) (μ : Measure ℝ) (f : ℝ → ℝ) :=
  Tendsto (fun n => functional (v n) (divided p n) q h f) rising (𝓝 (avg μ (beta t f)))

variable [IsProbabilityMeasure μ]

theorem Passes.add {h : 0 < t} (a : Passes v p q h μ f) (d : Passes v p q h μ g)
    (r : Supported μ) (u : Continuous f) (y : Continuous g) :
    Passes v p q h μ (fun x => f x+g x) := by
  unfold Passes
  rw [show beta t (fun x => f x+g x) = fun x => beta t f x+beta t g x from funext (beta_add t u y),
    r.add (beta_ct _ u) (beta_ct _ y)]
  simp only [functional_add _ _ _ _ u y]
  exact Tendsto.add a d

omit [IsProbabilityMeasure μ] in
theorem Passes.scale {h : 0 < t} (a : Passes v p q h μ f) (c : ℝ) :
    Passes v p q h μ (fun x => c*f x) := by
  unfold Passes
  rw [show beta t (fun x => c*f x) = fun x => c*beta t f x from funext (beta_scale _ _ _),avg_scale]
  simp only [functional_scale]
  exact Tendsto.const_mul _ a

theorem Samples.polynomial (s : Samples v b p μ) (gp : Regular v) (eu : Euler3)
    (sup : Supported μ) (q : ℝ) (ht : 5 ≤ t) (h : 0 < t) (P : Polynomial ℝ) :
    Passes v p q h μ (fun x => P.eval x) := by
  induction P using Polynomial.induction_on' with
  | add f g a d =>
    simp only [Polynomial.eval_add]
    exact a.add d sup f.continuous g.continuous
  | monomial r c =>
    simp only [Polynomial.eval_monomial]
    apply Passes.scale
    unfold Passes
    rw [show beta t (fun z => z^r) = fun x => profile t (r+3) x / (((r:ℝ)+1)*(r+2))
      from funext (beta_power r t (by omega)),avg_div]
    exact s.power gp eu q ht h r

omit [IsProbabilityMeasure μ] in
theorem Passes.compare (e : Fits R v) (m : Rich R p q) (l : 0 ≤ q)
    {h : 0 < t} (a : Passes v p q h μ f) (u : Continuous f)
    (z : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) :
    usefulMass R p t * wedge f q ≤ avg μ (beta t f) :=
  ge_of_tendsto a (Eventually.of_forall fun n => functional_trial e m l u z n)

end
end EpsNets3D.Transversals.Records
