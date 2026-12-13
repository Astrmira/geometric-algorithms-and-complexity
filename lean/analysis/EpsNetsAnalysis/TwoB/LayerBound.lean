module

public import EpsNetsAnalysis.TwoB.LayerPlan

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset


/-- 用层号的常量平移吸收各层统一的样本数因子。 -/
def level (A : ℕ) (r : ℝ) := invAck r + (4*A+1)

def netCost (Γ A : ℕ) := 8*A*repairCost (vcBudget Γ)*factor A*(52*(4*A+3)+1)

theorem ack_grow (a n : ℕ) (p : 1 ≤ a) :
    2^n * ack a 3 ≤ ack (a+n) 3 := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [pow_succ',mul_assoc,← Nat.add_assoc,ack_three]
    obtain ⟨j,hj⟩ := Nat.exists_eq_succ_of_ne_zero (by omega : a+n ≠ 0)
    rw [hj] at ih ⊢
    exact (Nat.mul_le_mul_left 2 ih).trans (ack_inc j 3)

theorem level_ok (A : ℕ) (r : ℝ) : 4*A*⌈r⌉₊ + 1 ≤ ack (level A r) 3 := by
  have u : 1 ≤ invAck r := Nat.succ_pos _
  have q : ⌈r⌉₊ ≤ ack (invAck r) 3 := by
    apply Nat.ceil_le.mpr
    apply (invAck_spec r).trans
    exact_mod_cast (show ack (invAck r - 1) 3 ≤ ack (invAck r) 3 from
      ack3_mono (Nat.sub_le _ _))
  apply le_trans _ (ack_grow _ (4*A+1) u)
  apply le_trans _ (Nat.mul_le_mul_right _ (nat_le_two_pow (4*A+1)))
  rw [add_mul,one_mul]
  exact Nat.add_le_add (Nat.mul_le_mul_left _ q) (le_trans (by decide) (ack_double _ _))

theorem netCost_ok (Γ A : ℕ) (r : ℝ) :
    8*A*cost Γ A (level A r) ≤ netCost Γ A * invAck r := by
  have h : 1 ≤ invAck r := Nat.succ_pos _
  have u : 52 * (level A r + 1) + 1 ≤ (52*(4*A+3)+1)*invAck r := by
    unfold level
    linarith only [h,Nat.mul_le_mul_left A h]
  unfold cost cutoff netCost
  rw [mul_assoc (8*A*repairCost (vcBudget Γ)*factor A)]
  exact (le_of_eq (by ring)).trans (Nat.mul_le_mul_left _ u)

variable {P X V : Type} [Fintype X] [Fintype V] {I : Finset V} {C : V → P → Prop}
  {Γ A : ℕ} {ε : ℝ}

theorem Decomposition.epsilon (h : Decomposition C I Γ A) (gr : SampleBound.Growth C 8)
    (wide : 128 ≤ Γ) (a : 1 ≤ A) (p : X → P) (n : 0 < Fintype.card X)
    (ep : 0 < ε) (big : ∀ v ∈ I, ε*Fintype.card X ≤ (col (liftRows p C) v).card) :
    ∃ T, Covers C I T ∧ ε*T.card ≤ (netCost Γ A : ℝ)*invAck (1/ε) := by
  let k := ⌈ε*Fintype.card X⌉₊
  have hk : 0 < k := Nat.ceil_pos.mpr (by positivity)
  have u : ε*Fintype.card X ≤ k := Nat.le_ceil _
  have nr : Fintype.card X ≤ ⌈1/ε⌉₊ * k := by
    have q := mul_le_mul (Nat.le_ceil (1/ε)) u (by positivity) (by positivity)
    rw [← mul_assoc,one_div_mul_cancel ep.ne',one_mul] at q
    exact_mod_cast q
  obtain ⟨T,v,b⟩ := (h.strategy gr wide a (level_ok A (1/ε))).cover a p hk nr
    (fun i hi => Nat.ceil_le.mpr (big _ hi))
  have c := b.trans (Nat.mul_le_mul_right _ (netCost_ok _ _ _))
  have g : (T.card : ℝ)*k ≤ (netCost Γ A : ℝ)*invAck (1/ε)*Fintype.card X := by
    exact_mod_cast c
  refine ⟨T,v,le_of_mul_le_mul_right ?_ (show (0:ℝ) < Fintype.card X by positivity)⟩
  rw [mul_comm ε,mul_assoc]
  exact (mul_le_mul_of_nonneg_left u (by positivity)).trans g

end
end EpsNets3D.TwoB.Upper
