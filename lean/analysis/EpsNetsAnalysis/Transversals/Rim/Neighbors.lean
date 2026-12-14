module

public import EpsNetsAnalysis.Transversals.Rim.Query
public import EpsNetsAnalysis.Transversals.Rim.Paths

@[expose] public section

namespace EpsNets3D.Transversals.Rim
noncomputable section
open scoped Classical
open Finset

open Real Ladder Shell
variable {I J : Type} {X A S : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {σ τ : Bool}
  {g Y : I → ℝ} {p q : I} {f : I → ℕ} {K v : ℝ}

variable {u : Offset b} {Z : Finset ℤ} {a₀ : J → ℝ}

def active (X : Finset I) (Y g : I → ℝ) (b : ℕ) (u : Offset b) (K : ℝ) (ξ : ℤ) :=
  X.filter fun p => ∃ a,Same b ξ u.1 (g p) a (Y p) ∧ Link b ξ u (g p) a (Y p) ∧
    ¬drop X Y u.1 b K ξ (g p) a

theorem adjacent (s : Same b ξ u.1 x a y) (d : Link b ξ u x a y)
    (X : Finset I) (Y : I → ℝ) :
    (block X Y u.1 (scale b ξ x) y).card+(block X Y u.1 (scale b ξ x) a).card ≤
      (block X Y u.1 (parent b ξ x) y).card := by
  have q : scale b ξ x ≤ parent b ξ x := le_add_of_nonneg_right (Int.natCast_nonneg _)
  have r : Disjoint (block X Y u.1 (scale b ξ x) y) (block X Y u.1 (scale b ξ x) a) := by
    rw [Finset.disjoint_left]
    intro z v w
    have t := (member.mp v).2.symm.trans (member.mp w).2
    unfold Link at d
    omega
  rw [←card_union_of_disjoint r]
  apply card_le_card
  apply union_subset (along _ _ _ _ q)
  rw [coincide X Y s]
  exact along _ _ _ _ q

theorem cost (h : 0 ≤ v) (r : log X.card ≤ v)
    (u : Offset b) (Y g : I → ℝ) (K : ℝ) (Z : Finset ℤ) :
    ∑ ξ ∈ Z,((active X Y g b u K ξ).card:ℝ) ≤ Drops.allowance (depth b) v (exp (-K))*X.card := by
  apply Occurrences.count (U:=active X Y g b u K) (fun _ _ => filter_subset ..)
  intro p d
  let W := Occurrences.through Z (active X Y g b u K) p
  have w (ξ) (l : ξ ∈ W) : ∃ a,Same b ξ u.1 (g p) a (Y p) ∧ Link b ξ u (g p) a (Y p) ∧
      ¬drop X Y u.1 b K ξ (g p) a := (mem_filter.mp (Occurrences.incident.mp l).2).2
  choose! a s t e using w
  apply Drops.neighbors (t:=fun ξ : ℤ => -ξ)
    (C:=fun ξ => block X Y u.1 (parent b ξ (g p)) (Y p))
    (B:=fun ξ => block X Y u.1 (scale b ξ (g p)) (Y p))
    (E:=fun ξ => block X Y u.1 (scale b ξ (g p)) (a ξ)) _ h _ _
    (fun ξ l => adjacent (s ξ l) (t ξ l) X Y)
  · intro ξ l
    rw [coincide X Y (s ξ l)]
    exact not_lt.mp (e ξ l)
  · exact fun _ _ _ _ e => neg_injective e
  · intro ξ _
    have z := card_pos.mpr ⟨p,incident d u.1 Y (parent b ξ (g p))⟩
    exact ⟨z,(log_le_log (Nat.cast_pos.mpr z) (Nat.cast_le.mpr (card_filter_le ..))).trans r⟩
  intro ξ _ δ _ v
  apply along
  unfold parent scale index
  omega

end
end EpsNets3D.Transversals.Rim
