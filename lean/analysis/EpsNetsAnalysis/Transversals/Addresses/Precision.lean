module

public import EpsNetsAnalysis.Transversals.Addresses.Limit

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall

def budgetBits (i : ℕ) := 15000000000 * (Nat.log 2 (i+2) + 1)

def sequence (i : ℕ) := point (digits i)

theorem stops (i n : ℕ) (h : i < n) :
    (walk (digits i) (n+1)).p = (walk (digits i) n).p := by
  let t := tree (digits i)
  have a : i < 2 ^ offset t n :=
    (h.trans_le (offset_ge t n)).trans Nat.lt_two_pow_self
  change (node t (digits i) (n+1)).p = (node t (digits i) n).p
  rw [node,zero_after t n i a]
  exact (family _ _ _).zero

theorem final_term (i : ℕ) : sequence i = (walk (digits i) (i+1)).p := by
  apply tendsto_nhds_unique (point_limit (digits i))
  apply tendsto_const_nhds.congr'
  filter_upwards [eventually_ge_atTop (i+1)] with n h
  induction n,h using Nat.le_induction with
  | base => rfl
  | succ n h ih => rw [stops i n h,ih]

theorem node_bits (i n : ℕ) : Grid (budgetBits i) (walk (digits i) n).p := by
  let t := tree (digits i)
  change Grid _ (node t (digits i) n).p
  induction n with
  | zero =>
    exact (root_grid t).extend (by unfold depth budgetBits;omega)
  | succ n ih =>
    rw [node]
    by_cases a : child t n (digits i) = child t n (digits 0)
    · rw [a,(family _ _ _).zero]
      exact ih
    have v : 2^offset t n ≤ i := le_of_not_gt fun e => a (zero_after _ _ _ e)
    have p : offset t n ≤ Nat.log 2 (i+2) :=
      (Nat.le_log_iff_pow_le (by decide) (by omega)).mpr (v.trans (by omega))
    apply ((family _ _ _).grid _ a).extend
    have w := size_from_offset t n
    unfold depth budgetBits
    omega

theorem coordinate (i : ℕ) (j : Fin 4) :
    ∃ a : ℤ, a.natAbs ≤ 2^budgetBits i ∧ sequence i j = a / (2^budgetBits i:ℝ) := by
  apply Grid.small _ _ j
  · rw [final_term]
    exact node_bits _ _
  exact (norm_point _).trans (by norm_num)

theorem sequence_inj : Function.Injective sequence := by
  intro i j e
  have h : digits i = digits j := point_inj e
  have w := congrArg (fun s => low s (i+j)) h
  have a : i < 2^(i+j) := (Nat.le_add_right _ _).trans_lt Nat.lt_two_pow_self
  have b : j < 2^(i+j) := (Nat.le_add_left _ _).trans_lt Nat.lt_two_pow_self
  simpa only [low_digits,Nat.mod_eq_of_lt a,Nat.mod_eq_of_lt b] using w

end
end EpsNets3D.Transversals.Addresses
