module

public import EpsNetsAnalysis.Transversals.Dual.Finite

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

variable {l h : ℝ} {s : ℕ}

open Real

def weight (t : ℝ) := log (2+(invAck t:ℝ))

theorem weight_bounds (t : ℝ) :
    (logInv t:ℝ) ≤ 2*weight t ∧ weight t ≤ 2*logInv t := by
  have a : (2:ℝ)^(logInv t) ≤ 2+(invAck t:ℝ) := by
    exact_mod_cast Nat.pow_log_le_self 2 (by omega : 2+invAck t ≠ 0)
  have b : 2+(invAck t:ℝ) < (2:ℝ)^(logInv t+1) := by
    exact_mod_cast Nat.lt_pow_succ_log_self (by decide : 1<2) (2+invAck t)
  have u := log_le_log (by positivity) a
  have v := log_le_log (by positivity) b.le
  rw [log_pow] at u
  rw [log_pow,Nat.cast_add,Nat.cast_one] at v
  unfold weight
  have e : 1 ≤ (logInv t:ℝ) := by exact_mod_cast (log_price t).1
  constructor <;> nlinarith [log_two_gt_d9,log_two_lt_d9]

theorem capacity_pos : 0 < capacity := by
  have := code_exists
  unfold capacity
  positivity

def factor (s : ℕ) := 42*((s:ℝ)+1)^2 * capacity

theorem cost_weight (s : ℕ) (z : 0 ≤ t) : cost s t ≤ factor s * (t*weight t) := by
  have l : ((logInv t+20:ℕ):ℝ) ≤ 21*(logInv t:ℝ) := by exact_mod_cast (log_price t).2
  have e : ((logInv t+20:ℕ):ℝ) ≤ 42*weight t := by linarith [(weight_bounds t).1]
  have := capacity_pos
  apply le_trans (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left e
    (show 0 ≤ ((s:ℝ)+1)^2*capacity by positivity)) z)
  unfold factor
  exact le_of_eq (by ring)

end
end EpsNets3D.Transversals.Dual
