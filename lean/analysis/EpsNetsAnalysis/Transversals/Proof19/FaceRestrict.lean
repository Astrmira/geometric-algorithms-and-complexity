module

public import EpsNetsAnalysis.Transversals.Proof19.FaceExtend

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Face
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Hard.Grid Moment
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {u : Core I J → ℝ} {B : Core I J → Core I J → ℝ}

def Zero (u : Core I J → ℝ) := ∀ j, u (.inr j) = 0

theorem zeroed (w : I → ℝ) : Zero (Moment.fill (Sum.inl (β:=J)) w) := by
  intro j
  exact at_other w (by simp)

theorem reduce_sum (a : Zero u) : ∑ i, u i = ∑ i, u (.inl i) := by
  rw [Fintype.sum_sum_type]
  simp [a _]

theorem reduce_load (a : Zero u) (j : J) :
    load (scheme R) u (.inr j) = load R (fun i => u (.inl i)) j := by
  rw [load,load,sum_filter,Fintype.sum_sum_type,sum_filter]
  simp only [a _,scheme,ite_self,sum_const_zero,add_zero]
  apply sum_congr rfl;intro i _
  congr!

theorem feasible (a : Zero u) (g : Feasible (scheme R) u) :
    Feasible R (fun i => u (.inl i)) := by
  refine ⟨fun i => g.lo _,fun i => g.hi _,fun j => ?_⟩
  rw [←reduce_load a]
  exact g.hit _

theorem shrink (a : Zero u) (g : SA (scheme R) u B) :
    SA R (fun i => u (.inl i)) (fun i j => B (.inl i) (.inl j)) := by
  have n (i : I) : Zero (B (.inl i)) := fun j =>
    le_antisymm ((g.symm _ _).le.trans ((g.cap _ _).trans (a j).le)) (g.pos _ _)
  refine ⟨feasible a g.toFeasible,fun i => g.diag _,fun i j => g.symm _ _,
    fun i j => g.pos _ _,fun i j => g.cap _ _,fun i j => g.lower _ _,?_,?_⟩
  · intro i j
    exact (g.inc _ _).trans_eq (reduce_load (n i) j)
  intro i j
  have b : Zero (fun l => u l - B (.inl i) l) := fun j => by simp only [a j,n i j,sub_zero]
  exact (g.exc _ _).trans_eq (reduce_load b j)

theorem shrink_psd (g : PSD u B) :
    PSD (fun i => u (.inl i)) (fun i j => B (.inl i) (.inl j)) := by
  intro z
  simpa [lin,Moment.quad,Fintype.sum_sum_type] using g (Sum.elim z (fun _ => 0))

end
end EpsNets3D.Transversals.Hard.Face
