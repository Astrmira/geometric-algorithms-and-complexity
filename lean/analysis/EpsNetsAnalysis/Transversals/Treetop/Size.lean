module

public import EpsNetsAnalysis.Transversals.Treetop.Clock
public import EpsNetsAnalysis.Transversals.Treetop.Delete

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


structure Size (k m n : ℕ) : Prop where
  four : 4 ≤ k
  branching : k^2 ≤ m
  fits : k*block k m ≤ n

def reps (k m n : ℕ) := n / block k m+1
def width (m n : ℕ) := Nat.log m n+1

namespace Size

variable (h : Size k m n)
include h

theorem kpos : 1 ≤ k := by have := h.four;omega
theorem many : 4 ≤ m := by
  have := Nat.pow_le_pow_left h.four 2
  have := h.branching
  omega

theorem high : k ≤ ht k := by
  have x := hist k
  have y := Nat.mul_le_mul_left k h.four
  omega

theorem full : 1 ≤ block k m := by
  have p := h.kpos
  have r := h.many
  unfold block
  exact Nat.succ_le_of_lt (by positivity)

theorem block_le : block k m ≤ n :=
  (Nat.le_mul_of_pos_left _ h.kpos).trans h.fits

theorem nbig : 4 ≤ n :=
  h.four.trans ((Nat.le_mul_of_pos_right k h.full).trans h.fits)

theorem height : ht k ≤ Nat.log m n :=
  Nat.le_log_of_pow_le (by have := h.many;omega)
    ((Nat.le_mul_of_pos_right _ h.kpos).trans h.block_le)

theorem logpos : 1 ≤ Nat.log m n := h.kpos.trans (h.high.trans h.height)

theorem lower : n ≤ reps k m n * block k m := by
  unfold reps
  rw [add_mul,one_mul,mul_comm]
  have := Nat.mod_add_div n (block k m)
  have := Nat.mod_lt n h.full
  omega

omit h in theorem upper : reps k m n * block k m ≤ n + block k m := by
  unfold reps
  rw [add_mul,one_mul]
  exact Nat.add_le_add_right (Nat.div_mul_le_self _ _) _

theorem copy_code : Nonempty (Fin (reps k m n) ↪ (Fin (width m n) → Fin m)) := by
  apply Function.Embedding.nonempty_of_card_le
  rw [Fintype.card_fin,Fintype.card_fun,Fintype.card_fin,Fintype.card_fin]
  exact Nat.lt_of_le_of_lt (Nat.div_le_self n (block k m))
    (Nat.lt_pow_succ_log_self (b:=m) (by have := h.many;omega) n)

theorem axes : Fintype.card (Axis k (width m n)) ≤ 3*Nat.log m n := by
  rw [Fintype.card_sum,Fintype.card_fin]
  change Nat.log m n+1+ht k ≤ _
  have := h.height
  have := h.logpos
  omega

end Size

end Levels

end
end EpsNets3D.Transversals.Treetop
