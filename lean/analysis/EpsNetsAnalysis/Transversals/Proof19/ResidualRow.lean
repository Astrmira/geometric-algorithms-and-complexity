module

public import EpsNetsAnalysis.Transversals.Proof19.Essential

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph
variable {P : List Pt} {s t x y u : Pt}

def improves (s u t : Pt) := sq u t < sq s t

def optional (P : List Pt) (s t : Pt) := ∃ u ∈ P, u ≠ t ∧ improves s u t

def live (P : List Pt) (s t : Pt) :=
  s ∈ P ∧ t ∈ P ∧ s ≠ t ∧
    ∀ u ∈ P, improves s u t → optional P s u ∧ optional P u s ∧
      (u = t ∨ ∃ a ∈ P, improves s a u ∧ ¬improves s a t)

def unordered (s u x y : Pt) := (s=x ∧ u=y) ∨ (s=y ∧ u=x)

def included (P : List Pt) (x y s t : Pt) :=
  ∀ u ∈ P, improves x u y → ∃ a ∈ P, improves s a t ∧ unordered x u s a

theorem reflex (n : s ≠ t) : improves s t t := by
  unfold improves
  rw [Lattice.closer,dist_self]
  exact dist_pos.mpr (point_inj.ne n)

theorem unique (r : live P s t) (a : x ∈ P) (b : y ∈ P) (n : x ≠ y)
    (p : included P x y s t) : x=s ∧ y=t := by
  obtain ⟨_,_,_,f⟩ := r
  obtain ⟨i,c,u,h⟩ := p y b (reflex n)
  have e : x=s := by
    by_contra no
    obtain ⟨rfl,rfl⟩ := h.resolve_left (by tauto)
    obtain ⟨z,d,g,w⟩ := (f _ c u).2.1
    obtain ⟨j,_,_,l⟩ := p z d w
    unfold unordered at l
    tauto
  subst x
  have k : y=i := (h.resolve_right (by tauto)).2
  subst i
  refine ⟨rfl,?_⟩
  rcases (f _ b u).2.2 with l|⟨j,h,m,g⟩
  · exact l
  obtain ⟨v,_,w,t⟩ := p j h m
  rcases t with ⟨_,rfl⟩|⟨rfl,rfl⟩
  · contradiction
  exact (lt_irrefl _ m).elim

end
end EpsNets3D.Transversals.Hard.Cut
