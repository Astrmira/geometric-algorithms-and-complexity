module

public import EpsNetsAnalysis.Transversals.Remaining.LayerMean
public import EpsNetsAnalysis.Transversals.Remaining.LayerErrors
public import EpsNetsAnalysis.Transversals.Remaining.TentConclusion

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

theorem Samples.shallow (s : Samples v b p μ) (g : Regular v) (w : Welzl3)
    (u : Supported μ) : ShallowLaw μ := by
  intro m r h
  rw [u.prefix]
  refine good_nonnegative p m (lossMax_nn m r) ?_
    (fun n x => loss_bound (b n) x r) (s.loss_limit m r)
  intro n x i
  have e := w.loss_nn (general_tuple (g n) i) ((b n).map x) (r:=r) (by simpa only [Fintype.card_fin])
  rw [Fintype.card_fin] at e
  exact e

theorem Samples.deep (s : Samples v b p μ) (g : Regular v) (w : Welzl3) (u : Supported μ)
    (m r : ℕ) (h : 2*r+4 ≤ m) : 0 ≤ avg μ (depth m r) := by
  rw [u.depth_mean]
  apply div_nonneg _ (Nat.cast_nonneg _)
  refine good_nonnegative p m (chargeMax_nn m r) ?_
    (fun n x => charge_bound (b n) x r) (s.charge_limit m r)
  intro n x i
  have e := w.charge_nn (general_tuple (g n) i) ((b n).map x) (r:=r) (by simpa only [Fintype.card_fin])
  rw [Fintype.card_fin] at e
  exact e

theorem Samples.envelope (s : Samples v b p μ) (g : Regular v) (eu : Euler3) (w : Welzl3)
    (u : Supported μ) (e : Fits R v) (l : Rich R p q) (lo : q ∈ Set.Icc (0:ℝ) 1) :
    Envelope μ q (usefulMass R p) :=
  ⟨u,fun _ _ _ ht hj hi _ => s.tent g eu u e l lo ht hj hi,
    u.ramps (s.shallow g w u),s.deep g w u⟩

end
end EpsNets3D.Transversals.Records
