module

public import EpsNetsAnalysis.Transversals.PowerSlice.Chart

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}

open BandCover
variable [Fintype I] [DecidableEq I] [DecidableEq J] {c : Design}


def Dense (U S : Finset I) (Y V : I → ℝ) (r : Branch b) (H : ℝ) :=
  SupportsRight U S Y V r ∧ ∃ A : Finset I,A ⊆ U ∧ H ≤ A.card ∧
    ∀ x ∈ A,r.accepts (Y x) (V x)

variable {α : Type} [DecidableEq α] {Z : α → Finset I} {k : J → α} {V : I → ℝ}

theorem prefixes (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^D)
    (h : ∀ j ∈ T,Strict P (G j)) (u : 0 < w) (a : 0 ≤ H)
    (s : ∀ z ∈ T.image k,Z z ⊆ X)
    (cost : ∑ z ∈ T.image k,((Z z).card:ℝ) ≤ exp H*X.card)
    (y : ∀ j ∈ T,Dense (Z (k j)) (G j) Y V (B j) (2^i/w)) :
    Raffle.Linear G T (2^i) (Occurrences.chargeRate d (length b) D w H*X.card) := by
  apply Occurrences.uniform dim m h s cost u a
  intro z _
  have v (j) (p : j ∈ Occurrences.assigned T k z) :
      Dense (Z z) (G j) Y V (B j) (2^i/w) := by
    obtain ⟨l,r⟩ := Occurrences.member.mp p
    rw [←r]
    exact y _ l
  have t : Supports Y V B (Z z) (full (Z z)) G (Occurrences.assigned T k z) :=
    fun _ p _ r => (v _ p).1 _ (mem_inter.mp r).1
  refine ⟨_,_,_,t.tree e (path ..),?_⟩
  intro j r
  obtain ⟨A,q,f,l⟩ := (v _ r).2
  apply f.trans
  apply Nat.cast_le.mpr
  apply card_le_card
  exact fun _ a => in_piece.mpr ⟨mem_inter.mpr ⟨q a,q a⟩,l _ a⟩

theorem winner (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^D)
    (h : ∀ j ∈ T,Strict P (G j)) (u : 0 < w) (a : 0 ≤ H)
    (s : ∀ z,Z z ⊆ X)
    (cost : ∀ A : Finset α,∑ z ∈ A,((Z z).card:ℝ) ≤ exp H*X.card)
    (y : ∀ j ∈ T,∃ z,Dense (Z z) (G j) Y V (B j) (2^i/w)) [Nonempty α] :
    Raffle.Linear G T (2^i) (Occurrences.chargeRate d (length b) D w H*X.card) := by
  choose! k v using y
  exact prefixes (k:=k) dim e m h u a (fun _ _ => s _) (cost _) v

end
end EpsNets3D.Transversals.PowerSlice
