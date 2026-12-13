module

public import EpsNetsAnalysis.Transversals.Thin.Mean

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

variable [Fintype X]
def row (M : V → X → Prop) (I : Finset V) (x : X) := I.filter (fun i => M i x)

def views (M : V → X → Prop) (I : Finset V) := univ.image (row M I)
def small (M : V → X → Prop) (I : Finset V) (k : ℕ) :=
  (views M I).filter (fun S => S.card ≤ k)
def exactRows (M : V → X → Prop) (I : Finset V) (k : ℕ) :=
  (views M I).filter (fun S => S.card = k)
def sides (M : V → X → Prop) (I : Finset V) (k : ℕ) :=
  (I.powersetCard 2).filter (fun B => ∃ E ∈ small M I k, B ⊆ E)

structure Simple (M : V → X → Prop) (L : ℕ) : Prop where
  growth : ∀ I, (views M I).card ≤ (I.card+1)^9
  pairs : ∀ I, (exactRows M I 2).card ≤ L*I.card

@[simp] theorem in_views : E ∈ views M I ↔ ∃ x, row M I x = E := by simp [views]

omit [Fintype X] in
@[simp] theorem in_row : i ∈ row M I x ↔ i ∈ I ∧ M i x := mem_filter

omit [Fintype X] in
theorem row_mono (s : J ⊆ I) (M : V → X → Prop) (x : X) :
    row M J x ⊆ row M I x := filter_subset_filter _ s

omit [Fintype X] in
theorem row_cut (s : J ⊆ I) (M : V → X → Prop) (x : X) :
    row M J x = row M I x ∩ J := by
  ext i
  simp only [mem_inter,in_row]
  exact ⟨fun a => ⟨⟨s a.1,a.2⟩,a.1⟩,fun a => ⟨a.2,a.1.2⟩⟩

theorem in_small : E ∈ small M I k ↔ (∃ x, row M I x = E) ∧ E.card ≤ k := by
  simp only [small,mem_filter,in_views]

theorem sub (v : E ∈ views M I) : E ⊆ I := by
  obtain ⟨_,rfl⟩ := in_views.mp v
  exact filter_subset _ _

theorem view_cut (v : E ∈ views M I) (t : J ⊆ I) : E ∩ J ∈ views M J := by
  obtain ⟨x,rfl⟩ := in_views.mp v
  exact in_views.mpr ⟨x,row_cut t M x⟩

end
end EpsNets3D.Transversals.Thin
