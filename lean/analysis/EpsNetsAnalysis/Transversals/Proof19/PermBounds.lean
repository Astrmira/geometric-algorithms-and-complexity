module

public import EpsNetsAnalysis.Transversals.Proof19.PermCount

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I : Type} [Fintype I] {q n a : ℕ} {U V W D : Finset I}

theorem up (p : 0 < q) :
    ((2050*q).choose (2*q):ℝ) ≤ (2:ℝ)^(26*q) := by
  apply (Sample.choose_le _ (by omega)).trans
  rw [show 26*q = 13*(2*q) by omega,pow_mul (2:ℝ) 13]
  apply pow_le_pow_left₀ (by positivity)
  push_cast
  rw [div_le_iff₀ (by positivity)]
  linarith [Nat.cast_nonneg (α:=ℝ) q]

theorem monotone {l : ℕ} (a : l ≤ n) (b : n ≤ q/2) : q.choose l ≤ q.choose n := by
  induction n, a using Nat.le_induction with
  | base => exact le_rfl
  | succ n h ih => exact (ih (by omega)).trans (Nat.choose_le_succ_of_lt_half_left (by omega))

theorem down (p : 0 < q) (u : 32*q ≤ a) (v : a ≤ 1025*q) :
    (2:ℝ)^(160*q) ≤ ((2050*q).choose a:ℝ) := by
  have j := monotone (q:=2050*q) u (by omega)
  apply le_trans _ (by exact_mod_cast j : ((2050*q).choose (32*q):ℝ) ≤ _)
  apply le_trans _ (Nat.pow_le_choose _ _)
  rw [le_div_iff₀ (by positivity)]
  have l : (((32*q).factorial:ℕ):ℝ) ≤ ((32*q:ℕ):ℝ)^(32*q) := by exact_mod_cast Nat.factorial_le_pow _
  apply le_trans (mul_le_mul_of_nonneg_left l (by positivity))
  rw [show 160*q = 5*(32*q) by omega,pow_mul,←mul_pow]
  apply pow_le_pow_left₀ (by positivity)
  norm_num
  exact_mod_cast (by omega : 32*(32*q) ≤ 2050*q+1-32*q)

end
end EpsNets3D.Transversals.Hard.Limited
