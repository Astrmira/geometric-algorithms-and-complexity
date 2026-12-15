module

public import EpsNetsAnalysis.Transversals.Shell.Interior
public import EpsNetsAnalysis.Transversals.Pockets.Bound

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {R Q P₀ : ℕ}


theorem chain (X : Finset I) (Y : I → ℝ) (σ : Bool) (T : Finset J)
    (h : J → ℤ) (a : J → ℝ) :
    Pockets.Chain T (fun j => block X Y σ (h j) (a j)) := by
  intro j _ k _ x t u
  dsimp only
  rw [←coincide X Y (member.mp t).2,←coincide X Y (member.mp u).2]
  rcases le_total (h j) (h k) with l|l
  · exact Or.inl (along _ _ _ _ l)
  exact Or.inr (along _ _ _ _ l)

def tier (R n : ℕ) := Nat.log 2 n/R
def floorSize (R j : ℕ) := 2^(j*R)

theorem floor_pos (R j : ℕ) : 0 < floorSize R j := by unfold floorSize;positivity

theorem lower (u : 0 < n) (R : ℕ) : floorSize R (tier R n) ≤ n :=
  (Nat.pow_le_pow_right (by decide : 0 < 2) (Nat.div_mul_le_self _ _)).trans
    (Nat.pow_log_le_self 2 u.ne')

theorem tier_upper (r : 0 < R) (n : ℕ) : n < 2^R*floorSize R (tier R n) := by
  unfold floorSize tier
  rw [←pow_add]
  apply lt_of_lt_of_le (Nat.lt_pow_succ_log_self (by decide : 1 < 2) n)
  apply Nat.pow_le_pow_right (by decide : 0 < 2)
  rw [Nat.mul_comm (Nat.log 2 n/R) R]
  have u := Nat.div_add_mod (Nat.log 2 n) R
  have s := Nat.mod_lt (Nat.log 2 n) r
  omega

theorem tier_bound (r : 0 < R) (a : n ≤ 2^P₀) (b : P₀ < Q*R) : tier R n < Q := by
  have h := Nat.log_mono_right (b:=2) a
  rw [Nat.log_pow (by decide : 1 < 2)] at h
  exact (Nat.div_lt_iff_lt_mul r).mpr (h.trans_lt b)

def room (X : Finset I) (Y : I → ℝ) (σ : Bool) (l : ℤ) (a : ℝ) (m : ℕ) :=
  m ≤ (block X Y σ l a).card

theorem room.up (u : room X Y σ l a m) (v : l ≤ r) : room X Y σ r a m :=
  le_trans u (card_le_card (along _ _ _ _ v))

theorem Interior.initial (v : Interior X S Y g b ξ t a i p) (u : 0 < b) :
    ∃ σ,p ∈ block X Y σ (start b (index b ξ t) i) a := by
  obtain ⟨σ,h⟩ := v.coarse u le_rfl
  refine ⟨σ,Ladder.member.mpr ⟨v.member,nested ?_ h⟩⟩
  unfold rough
  have := stretch b i
  omega

end
end EpsNets3D.Transversals.Shell
