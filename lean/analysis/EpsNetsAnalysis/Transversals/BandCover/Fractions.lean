module

public import EpsNetsAnalysis.Transversals.BandCover.Pieces

@[expose] public section

namespace EpsNets3D.Transversals.BandCover
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β : Type} {S : J → Finset I} {A Y : Finset J}
  {X : Finset I} {i j n k s r N L D : ℕ} {M C w h q : ℝ}

variable {X₀ : J → Finset I} {Z : Finset α} {Y₁ : ℕ → Finset J}
  {Q : α → J → Finset I} {B : α → ℝ}


variable [DecidableEq I] [DecidableEq J] {F G H : J → Finset I} {c f g : ℝ}

theorem three (p : 0 < q)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/q ≤ (X₀ j).card)
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,∀ x ∈ X₀ j,x ∈ F j ∨ x ∈ G j ∨ x ∈ H j)
    (a : Budget S (heavy Y₁ F (q*3)) L M c)
    (b : Budget S (heavy Y₁ G (q*3)) L M f)
    (v : Budget S (heavy Y₁ H (q*3)) L M g) :
    Budget S Y₁ L M (c+f+g) := by
  apply ((a.union b).union v).mono _ le_rfl
  intro i m j u
  have s : X₀ j ⊆ F j ∪ G j ∪ H j := by
    intro x l
    rcases t i m j u x l with z|z|z
    · exact mem_union_left _ (mem_union_left _ z)
    · exact mem_union_left _ (mem_union_right _ z)
    exact mem_union_right _ z
  have r := (card_le_card s).trans ((card_union_le ..).trans
    (Nat.add_le_add_right (card_union_le ..) _))
  have o : ((X₀ j).card:ℝ) ≤ (F j).card+(G j).card+((H j).card:ℝ) := by exact_mod_cast r
  simp only [mem_union,meets,u,true_and]
  by_contra! h
  have e : (2:ℝ)^i/q = 3*(2^i/(q*3)) := by field_simp
  linarith only [y i m j u,o,e,h.1.1,h.1.2,h.2]

theorem two (p : 0 < q)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/q ≤ (X₀ j).card)
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,∀ x ∈ X₀ j,x ∈ F j ∨ x ∈ G j)
    (a : Budget S (heavy Y₁ F (q*2)) L M c)
    (b : Budget S (heavy Y₁ G (q*2)) L M f) :
    Budget S Y₁ L M (c+f) := by
  apply (a.union b).mono _ le_rfl
  intro i m j u
  have s : X₀ j ⊆ F j ∪ G j := fun x l => mem_union.mpr (t i m j u x l)
  have r := (card_le_card s).trans (card_union_le ..)
  have o : ((X₀ j).card:ℝ) ≤ (F j).card+((G j).card:ℝ) := by exact_mod_cast r
  simp only [mem_union,meets,u,true_and]
  by_contra! h
  have e : (2:ℝ)^i/q = 2*(2^i/(q*2)) := by field_simp
  linarith only [y i m j u,o,e,h.1,h.2]

end
end EpsNets3D.Transversals.BandCover
