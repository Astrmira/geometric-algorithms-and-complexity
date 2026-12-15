module

public import EpsNetsAnalysis.Transversals.Proof19.FaceRealization
public import EpsNetsAnalysis.Transversals.Lattice.Grid

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph
abbrev Pt := ℤ × ℤ
variable {I : Type} {d : I → I → ℝ} {s t : I}

def Missing [Fintype I] (s t : I) : Graph I where
  adj i := univ.filter fun j =>
    i ≠ j ∧ ¬(i=s ∧ j=t) ∧ ¬(i=t ∧ j=s)
  symm := by
    intro i j
    simp only [mem_filter,mem_univ,true_and]
    grind
  free := by intro i;simp

theorem alternative (a : s ≠ t) (b : ¬close d s t) :
    ∃ x, x ≠ s ∧ x ≠ t ∧ d x t < d s t := by
  have b : ¬∀ k, k ≠ t → d s t ≤ d k t := fun e => b ⟨a,e⟩
  push Not at b
  obtain ⟨x,h,p⟩ := b
  exact ⟨x,by rintro rfl;exact lt_irrefl _ p,h,p⟩

theorem good_missing [Fintype I] (e : ∀ i j, i ≠ j → d j j < d i j)
    (v : s ≠ t) (a : ¬close d s t) (b : ¬close d t s) : good d (Missing s t) := by
  intro i
  refine ⟨(Missing s t).free i,?_⟩
  intro j n
  by_cases h : i = s ∧ j = t
  · rcases h with ⟨rfl,rfl⟩
    obtain ⟨x,r,f,u⟩ := alternative v a
    exact ⟨x,by simp [Missing,r,f,r.symm],u⟩
  by_cases k : i = t ∧ j = s
  · rcases k with ⟨rfl,rfl⟩
    obtain ⟨x,r,f,u⟩ := alternative v.symm b
    exact ⟨x,by simp [Missing,r,f,r.symm],u⟩
  exact ⟨j,mem_filter.mpr ⟨mem_univ _,n.symm,h,k⟩,e i j n.symm⟩

theorem necessary [Fintype I] (e : ∀ i j, i ≠ j → d j j < d i j) (a : s ≠ t) :
    (∀ G : Graph I, good d G → t ∈ G.adj s) ↔ close d s t ∨ close d t s := by
  constructor
  · intro b
    by_contra! h
    have y := b _ (good_missing e a h.1 h.2)
    simp [Missing] at y
  exact fun h G w => mandatory w s (forced_iff.mpr h)

end
end EpsNets3D.Transversals.Hard.Cut
