module

public import EpsNetsAnalysis.Transversals.Remaining.Cage

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R n k : ℕ} {T : Type} {S : Finset (Sites R n k T)}

def printed : Sites R n k T → Fin (k+1)
  | .inl _ => 0
  | .inr (.inl _) => 0
  | .inr (.inr (_,j,_)) => j

theorem unused_copy (q : S.card ≤ k) :
    ∃ j : Fin (k+1), ∀ t l z, Sum.inr (Sum.inr (t,l,z)) ∈ S → l ≠ j := by
  have ne : ¬univ ⊆ S.image printed := by
    intro s
    have b := (card_le_card s).trans (card_image_le.trans q)
    rw [card_univ,Fintype.card_fin] at b
    omega
  obtain ⟨j,_,p⟩ := not_subset.mp ne
  refine ⟨j,?_⟩
  rintro t l z m rfl
  exact p (mem_image_of_mem printed m)

def rootList (S : Finset (Sites R n k T)) :=
  univ.filter fun i => Sum.inl i ∈ S

def vertexList (S : Finset (Sites R n k T)) :=
  univ.filter fun v => Sum.inr (Sum.inl v) ∈ S

theorem roots_le (S : Finset (Sites R n k T)) : (rootList S).card ≤ S.card := by
  exact card_le_card_of_injOn (fun i => Sum.inl i)
    (fun _ m => (mem_filter.mp m).2) (fun _ _ _ _ e => Sum.inl.inj e)

theorem vertices_le (S : Finset (Sites R n k T)) : (vertexList S).card ≤ S.card := by
  exact card_le_card_of_injOn (fun v => Sum.inr (Sum.inl v))
    (fun _ m => (mem_filter.mp m).2) (fun _ _ _ _ e => Sum.inl.inj (Sum.inr.inj e))

end
end EpsNets3D.Transversals.Parametric
