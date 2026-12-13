module

public import EpsNetsAnalysis.TwoB.OrderGrid
public import Mathlib.Analysis.Analytic.Order
public import Mathlib.Analysis.Calculus.LocalExtr.Rolle
public import Mathlib.Analysis.Calculus.IteratedDeriv.Lemmas

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff

variable {A : Set ℝ} {f : ℝ → ℝ} {k : ℕ}

def few (A : Set ℝ) (f : ℝ → ℝ) (k : ℕ) :=
  ∃ Z : Finset ℝ, Z.card ≤ k ∧ ∀ x ∈ A, f x = 0 → x ∈ Z

theorem few_of_counts
    (h : ∀ T : Finset ℝ, (∀ x ∈ T, x ∈ A ∧ f x = 0) → T.card ≤ k) : few A f k := by
  let U := {x | x ∈ A ∧ f x = 0}
  have w : U.Finite := by
    by_contra p
    obtain ⟨T,m,b⟩ := Set.Infinite.exists_subset_card_eq p (k+1)
    have := h T (fun _ u => m u)
    omega
  exact ⟨w.toFinset,h _ (fun _ x => w.mem_toFinset.mp x),fun _ u v => w.mem_toFinset.mpr ⟨u,v⟩⟩

theorem rolle_step (o : A.OrdConnected) (hf : ContinuousOn f A) (d : few A (deriv f) k) :
    few A f (k+1) := by
  obtain ⟨U,p,q⟩ := d
  apply few_of_counts
  intro T h
  refine le_trans (card_le_of_interleaved (t := U) ?_) (Nat.add_le_add_right p 1)
  intro x hx y hy b _
  have sub := o.out (h _ hx).1 (h _ hy).1
  obtain ⟨z,m,e⟩ := exists_deriv_eq_zero b (hf.mono sub) ((h _ hx).2.trans (h _ hy).2.symm)
  exact ⟨z,q z (sub ⟨m.1.le,m.2.le⟩) e,m⟩

theorem rolle (o : A.OrdConnected) (hf : ∀ i, ContinuousOn (iteratedDeriv i f) A)
    (d : ∀ x ∈ A, iteratedDeriv k f x ≠ 0) : few A f k := by
  induction k generalizing f with
  | zero =>
    refine ⟨∅,le_rfl,fun x hx eq => (d x hx ?_).elim⟩
    simpa using eq
  | succ k ih =>
    have h := hf 0
    rw [iteratedDeriv_zero] at h
    refine rolle_step o h (ih (f := deriv f) (fun i => ?_) ?_)
    · rw [← iteratedDeriv_succ']
      exact hf _
    · rw [iteratedDeriv_succ'] at d
      exact d

variable {W : Type} [MetricSpace W]

def strip (A : Set ℝ) (w : W) (a : W × ℝ) (r : ℝ) :=
  {x ∈ A | (w,x) ∈ Metric.ball a r}

theorem strip_connected (w : W) (a : W × ℝ) (r : ℝ) (o : A.OrdConnected) :
    (strip A w a r).OrdConnected := by
  constructor
  intro x hx y hy t e
  refine ⟨o.out hx.1 hy.1 e,?_⟩
  have m := hx.2
  have n := hy.2
  simp only [Metric.mem_ball,Prod.dist_eq,max_lt_iff,Real.dist_eq,abs_lt] at m n ⊢
  exact ⟨m.1,by linarith [e.1],by linarith [e.2]⟩

end
end EpsNets3D.TwoB.Carrier
