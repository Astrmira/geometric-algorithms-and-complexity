module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorSize
public import EpsNetsAnalysis.Transversals.Remaining.AnchorGrow

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable [Fintype A] [DecidableEq A]

def Trial.binds (D : Trial I) (S : Finset I) :=
  D.runs S ∧ ∀ i ∈ S, ¬ D.above (D.chosen S) i

theorem Trial.partition (D : Trial I) (y : A → I) (P : Finset A) :
    (D.runs (support y) ∧ D.tight y = P) ↔
    (D.binds (support (fun i : P => y i.val)) ∧
      ∀ i : (Pᶜ:Finset A), D.above (D.chosen (support (fun i : P => y i.val))) (y i.val)) := by
  let T := support (fun i : P => y i.val)
  have inc : T ⊆ support y := by
    intro k l
    obtain ⟨i,rfl⟩ := seen.mp l
    exact seen.mpr ⟨i.val,rfl⟩
  constructor
  · rintro ⟨h,e⟩
    have out (i) (l : i ∉ P) : D.above (D.chosen (support y)) (y i) := by
      by_contra w
      exact l (e ▸ show i ∈ D.tight y from mem_filter.mpr ⟨mem_univ _,w⟩)
    have same : D.chosen (support y) = D.chosen T := by
      refine h.shrink inc fun k r z => ?_
      obtain ⟨i,rfl⟩ := seen.mp r
      exact out i (fun p => z (seen.mpr ⟨⟨i,p⟩,rfl⟩))
    refine ⟨⟨h.sub inc,fun i t => ?_⟩,fun i => ?_⟩
    · obtain ⟨k,rfl⟩ := seen.mp t
      rw [← same]
      have t : k.val ∈ D.tight y := e.symm ▸ k.property
      exact (mem_filter.mp t).2
    rw [← same]
    exact out _ (mem_compl.mp i.property)
  · rintro ⟨⟨h,f⟩,b⟩
    have ok (i) (t : i ∉ P) := b ⟨i,mem_compl.mpr t⟩
    obtain ⟨r,q⟩ := h.enlarge inc (by
      intro k m w
      obtain ⟨i,rfl⟩ := seen.mp m
      exact ok i (fun l => w (seen.mpr ⟨⟨i,l⟩,rfl⟩)))
    refine ⟨r,?_⟩
    ext i
    rw [tight,mem_filter,q]
    exact ⟨fun a => Classical.byContradiction (fun l => a.2 (ok i l)),fun l =>
      ⟨mem_univ _,f (y i) (seen.mpr ⟨⟨i,l⟩,rfl⟩)⟩⟩

end
end EpsNets3D.Transversals.Records
