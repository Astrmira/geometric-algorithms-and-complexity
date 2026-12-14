module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorProject

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
structure Trial (I : Type) where
  site : I → E
  neg : Finset I
  live : neg.Nonempty
  anchor : I
  ref : E

variable {I : Type} (D : Trial I)

def Trial.base (u : E) := ∀ j ∈ D.neg, 1 ≤ ⟪u,D.site D.anchor - D.site j⟫
def Trial.above (u : E) (i : I) := ∀ j ∈ D.neg, 0 < ⟪u,D.site i - D.site j⟫
def Trial.room (S : Finset I) : Set E :=
  {u | D.base u ∧ ∀ i ∈ S, ∀ j ∈ D.neg, 0 ≤ ⟪u,D.site i - D.site j⟫}
def Trial.runs (S : Finset I) :=
  ∃ u, D.base u ∧ ∀ i ∈ S, D.above u i
def Trial.chosen (S : Finset I) : E :=
  if h : ∃ u, Projects (D.room S) D.ref u then Classical.choose h else 0

theorem Trial.closed (S : Finset I) : IsClosed (D.room S) := by
  have c (i j) (r : ℝ) : IsClosed {u : E | r ≤ ⟪u,D.site i - D.site j⟫} :=
    isClosed_le continuous_const (by fun_prop)
  simp only [room,base,Set.ofPred_and,Set.ofPred_forall]
  exact (isClosed_iInter fun j => isClosed_iInter fun _ => c _ j _).inter
    (isClosed_iInter fun i => isClosed_iInter fun _ => isClosed_iInter fun j =>
      isClosed_iInter fun _ => c i j _)

theorem Trial.convex (S : Finset I) : Convex ℝ (D.room S) := by
  intro a ha b hb s t p q r
  have e (x : E) (z : ℝ) (f : z ≤ ⟪a,x⟫) (g : z ≤ ⟪b,x⟫) :
      z ≤ ⟪s • a + t • b,x⟫ := by
    rw [inner_add_left,real_inner_smul_left,real_inner_smul_left]
    exact (show z = s*z+t*z by rw [← add_mul,r,one_mul]).le.trans
      (add_le_add (mul_le_mul_of_nonneg_left f p) (mul_le_mul_of_nonneg_left g q))
  exact ⟨fun j l => e _ _ (ha.1 j l) (hb.1 j l),
    fun i m j l => e _ _ (ha.2 i m j l) (hb.2 i m j l)⟩

variable {D} {S T : Finset I} {u : E}

theorem Trial.runs.fits (h : D.runs S) : (D.room S).Nonempty := by
  obtain ⟨v,l,a⟩ := h
  exact ⟨v,l,fun i m j e => (a i m j e).le⟩

theorem Trial.runs.opt (h : D.runs S) : Projects (D.room S) D.ref (D.chosen S) := by
  have w := project_exists h.fits (D.closed S) (D.convex S) D.ref
  rw [chosen,dite_eq_left w]
  exact w.choose_spec

theorem Trial.runs.sub (h : D.runs S) (t : T ⊆ S) : D.runs T := by
  obtain ⟨v,l,a⟩ := h
  exact ⟨v,l,fun i m => a i (t m)⟩

theorem Trial.above.near (h : D.above u i) : ∀ᶠ v in 𝓝 u, D.above v i := by
  unfold Trial.above
  apply (eventually_all_finset _).mpr
  intro j e
  exact (show Continuous fun v : E => ⟪v,D.site i - D.site j⟫ by fun_prop).continuousAt
    (eventually_gt_nhds (h j e))

end
end EpsNets3D.Transversals.Records
