module

public import EpsNetsAnalysis.Transversals.Remaining.PaddingPieces

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {V E : Type} [Fintype V] [Fintype E] {h a : ℕ}

def pads (n h : ℕ) := 3 * (4*h-n)

abbrev PaddedV (V : Type) [Fintype V] (h : ℕ) := (Fin 6 × V) ⊕
  (Fin (pads (Fintype.card V) h) × Fin 4) ⊕ (Fin (Fintype.card V) × Bool × Pin)

abbrev PaddedE (V E : Type) [Fintype V] (h : ℕ) := (Fin 6 × E) ⊕
  (Fin (pads (Fintype.card V) h) × Fin 6) ⊕ (Fin (Fintype.card V) × Pin × Pin)

def increase (G : Cubic V E) (h : ℕ) : Cubic (PaddedV V h) (PaddedE V E h) :=
  unionGraph (copies 6 G)
    (unionGraph (copies (pads (Fintype.card V) h) tetra) (copies (Fintype.card V) pairs))

theorem increase_size (p : Fintype.card V ≤ 4*h) :
    Fintype.card (PaddedV V h) = 48*h := by
  rw [Fintype.card_sum,Fintype.card_sum,Fintype.card_prod,Fintype.card_prod,Fintype.card_prod,Fintype.card_prod,
    Fintype.card_fin,Fintype.card_fin,Fintype.card_fin,Fintype.card_fin,Fintype.card_bool,Fintype.card_fin]
  unfold pads
  omega

theorem increase_edges (p : Fintype.card V ≤ 4*h) (G : Cubic V E) :
    Fintype.card (PaddedE V E h) = 72*h := by
  have q := cubic_size (increase G h)
  rw [increase_size p] at q
  omega

variable {G : Cubic V E}

theorem increase_yes (p : Fintype.card V ≤ 4*h) (m : Has G h) :
    Has (increase G h) (18*h) := by
  have u := union_yes (copies_yes 6 m) (union_yes
    (copies_yes (pads (Fintype.card V) h) tetra_yes)
    (copies_yes (Fintype.card V) pairs_yes))
  rw [show 6*h+(pads (Fintype.card V) h*1+Fintype.card V*3)=18*h by unfold pads;omega] at u
  exact u

theorem increase_no (p : Fintype.card V ≤ 4*h) (m : Bounded G a) (e : 95*a ≤ 94*h) :
    ∃ b, Bounded (increase G h) b ∧ 95*b+6*h ≤ 95*(18*h) := by
  refine ⟨_,union_bound (copies_bound 6 m) (union_bound
    (copies_bound (pads (Fintype.card V) h) tetra_bound)
    (copies_bound (Fintype.card V) pairs_bound)),?_⟩
  unfold pads
  omega

end
end EpsNets3D.Transversals.LongGap
