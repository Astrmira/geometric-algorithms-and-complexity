module

public import EpsNetsAnalysis.Transversals.Diagram.Euclidean
public import EpsNetsAnalysis.Transversals.Diagram.Decide
public import EpsNetsAnalysis.Transversals.NetGraph.Core

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

open Diagram

variable [Fintype I] {P : I → ℂ} {a : ℝ}

def metric (P : I → ℂ) (i j : I) := dist (P i) (P j)

def diagramGraph (D : Frame I) : Graph I where
  adj i := univ.filter (D.linked i)
  symm := by
    intro i j
    simp only [mem_filter,mem_univ,true_and,Frame.checked]
    exact ⟨Frame.edge.symm,Frame.edge.symm⟩
  free := fun i e => (mem_filter.mp e).2.1 rfl

theorem diagram_good (h : Function.Injective P) (g : Function.Injective (horizontal P a)) :
    good (metric P) (diagramGraph (diagram g)) := by
  intro i
  refine ⟨(diagramGraph (diagram g)).free i,fun j n => ?_⟩
  obtain ⟨k,e,b⟩ := step h g n.symm
  exact ⟨k,mem_filter.mpr ⟨mem_univ _,Frame.checked.mpr e⟩,b⟩

theorem diagram_bound (D : Frame I) : total (diagramGraph D) ≤ 6 * Fintype.card I := by
  rw [total,← arc_count]
  simpa only [arcs,diagramGraph,mem_filter,mem_univ,true_and,Frame.checked] using D.both_le

def slopes (P : I → ℂ) := (range (Fintype.card I^2+1)).filter fun b : ℕ =>
  Function.Injective (horizontal P (b:ℝ))

theorem has_slope (h : Function.Injective P) : (slopes P).Nonempty := by
  obtain ⟨b,m,n⟩ := finite_shear h
  exact ⟨b,mem_filter.mpr ⟨m,n⟩⟩

def slopeIndex (h : Function.Injective P) := (slopes P).min' (has_slope h)

theorem slope_chosen (h : Function.Injective P) :
    slopeIndex h ≤ Fintype.card I ^ 2 ∧
    Function.Injective (horizontal P (slopeIndex h:ℝ)) := by
  have v := mem_filter.mp (min'_mem _ (has_slope h))
  exact ⟨Nat.le_of_lt_succ (mem_range.mp v.1),v.2⟩

def sparse (h : Function.Injective P) := diagramGraph (diagram (slope_chosen h).2)

theorem sparse_ok (h : Function.Injective P) :
    good (metric P) (sparse h) ∧ cost (sparse h) ≤ 3 * Fintype.card I := by
  refine ⟨diagram_good h (slope_chosen h).2,?_⟩
  have t : total (sparse h) ≤ 6 * Fintype.card I := diagram_bound _
  have q := twice (sparse h)
  omega

end
end EpsNets3D.Transversals.NetGraph
