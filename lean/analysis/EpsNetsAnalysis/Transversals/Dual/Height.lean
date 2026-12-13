module

public import EpsNetsAnalysis.Transversals.Dual.Growth
public import EpsNetsAnalysis.Transversals.Dual.Bands
public import EpsNetsAnalysis.TwoB.Dual

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable {t : ℝ}

theorem batch_crude (y : 1 ≤ t) :
    (4:ℝ)*Shallow.batch 4 t+1 ≤ 2^22*t^4 := by
  have a : 0 < t := by linarith
  have q : Shallow.ell t ≤ 4*t := (Real.log_le_sub_one_of_pos (by positivity)).trans
    (sub_le_self _ zero_le_one)
  have w := mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (Shallow.ell_pos y).le q 3)
    (by positivity : (0:ℝ) ≤ 8192*t)
  have e := Shallow.batch_high (d:=4) le_rfl y
  norm_num at e
  linarith only [e,w,one_le_pow₀ y (n:=4)]

theorem height (y : 1 ≤ t) : 4*Shallow.batch 4 t+1 ≤ ack (invAck t + 4) 3 := by
  let k := invAck t
  let a := ack (k+1) 4
  have h : t ≤ (a:ℝ) := (invAck_spec _).trans (Nat.cast_le.mpr (by
    change ack (k-1) 3 ≤ ack (k+1) 4
    exact (ack3_mono (show k-1 ≤ k+1 by omega)).trans (ack_mono _ (by decide))))
  have e : 4*Shallow.batch 4 t+1 ≤ 2^22*a^4 := by
    have w := (batch_crude y).trans (mul_le_mul_of_nonneg_left
      (pow_le_pow_left₀ (zero_le_one.trans y) h 4) (by positivity))
    exact_mod_cast w
  have c : 22+a*4 ≤ ack (k+2) 4 := by
    have h1 : 8 ≤ a := ack_double _ 4
    have h2 : 32*a ≤ ack (k+2) 4 := ack32 k
    omega
  change _ ≤ ack (k+3+1) 3
  rw [ack_three,ack_four (k+2)]
  apply le_trans e
  calc
    _ ≤ 2^22*(2^a)^4 := Nat.mul_le_mul_left _ (Nat.pow_le_pow_left (nat_le_two_pow _) _)
    _ = 2^(22+a*4) := by rw [pow_add,pow_mul]
    _ ≤ 2^(ack (k+2) 4) := Nat.pow_le_pow_right (by decide) c
    _ ≤ _ := ack_exp _ _

theorem log_price (t : ℝ) : 1 ≤ logInv t ∧ logInv t + 20 ≤ 21*logInv t := by
  have q : 1 ≤ logInv t := (Nat.le_log_iff_pow_le (by decide : 1 < 2)
    (show 2+invAck t ≠ 0 by omega)).mpr (by simp)
  omega

theorem fee_log (t : ℝ) :
    (fee (104*(invAck t+4+1)):ℝ) ≤ Real.exp ((logInv t+20 : ℕ):ℝ) := by
  have h : 2+invAck t < 2^(logInv t+1) := Nat.lt_pow_succ_log_self (by decide : 1<2) _
  rw [pow_succ] at h
  have g : fee (104*(invAck t+4+1)) ≤ 2^(logInv t+20) := by
    rw [pow_add]
    unfold fee
    omega
  have e : (2:ℝ) ≤ Real.exp 1 := by linarith [Real.add_one_le_exp 1]
  apply le_trans (Nat.cast_le (α:=ℝ) |>.mpr g)
  rw [Nat.cast_pow,Nat.cast_ofNat,←mul_one ((↑(logInv t+20:ℕ)):ℝ),Real.exp_nat_mul]
  exact pow_le_pow_left₀ (by norm_num) e _

end
end EpsNets3D.Transversals.Dual
