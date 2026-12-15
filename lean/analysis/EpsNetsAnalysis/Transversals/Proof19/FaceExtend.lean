module

public import EpsNetsAnalysis.Transversals.Proof19.ApproxHyper
public import EpsNetsAnalysis.Transversals.Moments.Sparse
public import EpsNetsAnalysis.Transversals.UniformCover.Values

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Face
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Hard.Grid Moment
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {u : Core I J → ℝ} {B : Core I J → Core I J → ℝ}

def only (R : I → J → Prop) (i : I) (y : Core I J) := scheme R (.inl i) y

omit [Fintype J] in
theorem dominate (j : J) (z : I → ℝ) (a : ∀ i, 0 ≤ z i) (x : I) :
    load R z j ≤ load (only R) z (.inl x) := by
  apply sum_le_sum_of_subset_of_nonneg
  · exact fun _ _ => mem_filter.mpr ⟨mem_univ _,trivial⟩
  exact fun i _ _ => a i

omit [Fintype J] in
theorem all [Nonempty J] (f : Feasible R w) : Feasible (only R) w := by
  refine ⟨f.lo,f.hi,?_⟩
  rintro (i|j)
  · let j := Classical.arbitrary J
    exact (f.hit j).trans (dominate j _ f.lo i)
  exact f.hit j

omit [Fintype J] in
theorem complete [Nonempty J] (f : SA R w Y) : SA (only R) w Y := by
  refine ⟨all f.toFeasible,f.diag,f.symm,f.pos,f.cap,f.lower,?_,?_⟩
  · rintro i (p|j)
    · let j := Classical.arbitrary J
      exact (f.inc i j).trans (dominate j _ (f.pos i) p)
    exact f.inc i j
  rintro i (p|j)
  · let j := Classical.arbitrary J
    exact (f.exc i j).trans (dominate j _ (fun a =>
      sub_nonneg.mpr ((f.symm i a).le.trans (f.cap a i))) p)
  exact f.exc i j

theorem extend [Nonempty J] (f : SA R w Y) :
    SA (scheme R) (Moment.fill Sum.inl w) (embed Sum.inl Y) :=
  embed_sa Sum.inl_injective (complete f)

end
end EpsNets3D.Transversals.Hard.Face
