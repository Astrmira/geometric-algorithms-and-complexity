module

public import EpsNetsAnalysis.Transversals.Embedding16.Rounding
public import EpsNetsAnalysis.Transversals.Embedding16.Realize

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


variable [Fintype Y] [Fintype V] {P : V → Y → ℝ}

theorem adjusted (p : 2 ≤ H) (n : (Fintype.card Y:ℝ) ≤ H)
    (a : (Fintype.card V:ℝ) ≤ H) (l : ∀ i, small H 132 (P i)) (i j : V) :
    budget H 288 (margin (digitized H P i) (digitized H P j) - H^300*margin (P i) (P j)) := by
  have e : margin (digitized H P i) (digitized H P j) - H^300*margin (P i) (P j) =
      (margin (approximation H (P i)) (approximation H (P j))-H^300*margin (P i) (P j)) +
      (2*(identifier i*identifier j)-identifier i*identifier i) := by
    rw [digitized,digitized,margin,dot_pair_one,dot_pair_one,margin,margin]
    ring
  rw [e]
  have u := code_small a i
  exact (deviation p n (l i) (l j)).add
    (((two_budget p).mul (u.mul (code_small a j))).sub (u.mul u) p) p

theorem round_preserves {R S : V → V → Prop} (g : Realizes R S P)
    (p : 2 ≤ H) (n : (Fintype.card Y:ℝ) ≤ H)
    (a : (Fintype.card V:ℝ) ≤ H) (l : ∀ i, small H 132 (P i)) :
    Realizes R S (digitized H P) := by
  have t : 0 ≤ H^300 := by positivity
  constructor
  · intro i j h
    have u := dominate (n:=300) (m:=288) p (by decide) (adjusted p n a l i j)
    linarith only [u,mul_le_mul_of_nonneg_left (g.accepted i j h) t]
  intro i j h
  have u := dominate (n:=300) (m:=288) p (by decide) (adjusted p n a l i j).neg
  linarith only [u,mul_le_mul_of_nonneg_left (g.rejected i j h) t]

structure Encoded (R S : V → V → Prop) (Y : Type) [Fintype Y] (H : ℝ) where
  position : V → Y → ℝ
  injective : Function.Injective position
  integral : ∀ i j,∃ z : ℤ,position i j=z
  bounded : ∀ i j,|position i j| ≤ H
  proof : Realizes R S position

variable [Fintype A] [Fintype B] [Fintype U] [Fintype J] [Fintype W]
  [DecidableEq B] [DecidableEq A] [Fintype X] [Fintype L]
  {D : Layout A B U J W}

abbrev Ambient (A B U : Type) := Initial A B U ⊕ Unit

def encode (h : D.Sized H) (T : Model r k X L) (c : r.b^k ≤ H) (b : 1 ≤ H*r.μ)
    (g : D.spread) (n : (Fintype.card (Initial A B U):ℝ) ≤ H)
    (a : (Fintype.card (Index A B J W T):ℝ) ≤ H) :
    Encoded (accepts T D.part) (admits T D.part) (Ambient A B U) (H^283) where
  position := digitized H (start H D T)
  injective := codes_inj ..
  integral := integer_coords H (start H D T)
  bounded i j := coordinate_bound (by linarith [h.high]) a (start_bound h T c i) j
  proof := round_preserves (realize h T c b g) (by linarith [h.high]) n a (start_bound h T c)

theorem ambient_size (A B U : Type) [Fintype A] [Fintype B] [Fintype U] :
    Fintype.card (Ambient A B U) =
      Fintype.card U + Fintype.card B * (2*Fintype.card A+2) + 5 := by
  simp only [Ambient,Initial,Coordinates,Slot,Piece,Fintype.card_sum,Fintype.card_prod,
    Fintype.card_fin,Fintype.card_unit]
  ring

end
end EpsNets3D.Transversals.Embedding16
