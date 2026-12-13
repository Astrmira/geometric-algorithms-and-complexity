module

public import EpsNetsAnalysis.Transversals.Congruent.Rotation

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

theorem head_equal (K : ℕ) (m : i ≤ d) (e : head d i s = head d i t) :
    direction K d s i = direction K d t i := by
  induction i with
  | zero => rfl
  | succ i ih =>
    have a := congrArg (· /2) e
    rw [prev m,prev m] at a
    rw [direction,direction,ih (by omega) a]
    have g : digit d (i+1) s = digit d (i+1) t := congrArg (fun n : ℕ => n%2) e
    unfold twist
    rw [g]

theorem split_gap (k : 1 ≤ K) (m : i ≤ d) (p : s < 2^d) (q : t < 2^d)
    (ne : head d i s ≠ head d i t) :
    15/8*gap K i ≤ ‖direction K d s i-direction K d t i‖ := by
  induction i with
  | zero =>
    exact (ne (by simp [head,Nat.div_eq_of_lt p,Nat.div_eq_of_lt q])).elim
  | succ i ih =>
    rw [direction,direction]
    by_cases e : head d i s = head d i t
    · have g : digit d (i+1) s ≠ digit d (i+1) t := by
        unfold digit
        rw [←prev m s,←prev m t] at e
        omega
      rw [head_equal K (by omega) e,←mul_sub,norm_mul,dir_unit,one_mul]
      exact (twist_change k _ _ _ _).2 g
    have b := ih (by omega) e
    have a := move_ge (y := direction K d t i) (x := direction K d s i)
      (a := twist K d (i+1) s) (b := twist K d (i+1) t) (dir_unit ..) (twist_unit ..)
    have g := (twist_change k i s t d).1
    have r : gap K i = 8*gap K (i+1) := by rw [gap_step];ring
    linarith [gap_lo k i]

theorem tail_error (k : 1 ≤ K) (d i j s t : ℕ) :
    |‖direction K d s (i+j)-direction K d t (i+j)‖ -
      ‖direction K d s i-direction K d t i‖| ≤ 2/7*(gap K i-gap K (i+j)) := by
  induction j with
  | zero => simp
  | succ j ih =>
    rw [←Nat.add_assoc,direction,direction,gap_step]
    have a := move_ge (y := direction K d t (i+j)) (x := direction K d s (i+j))
      (a := twist K d (i+j+1) s) (b := twist K d (i+j+1) t) (dir_unit ..) (twist_unit ..)
    have b := move_le (y := direction K d t (i+j)) (x := direction K d s (i+j))
      (a := twist K d (i+j+1) s) (b := twist K d (i+j+1) t) (dir_unit ..) (twist_unit ..)
    have g := (twist_change k (i+j) s t d).1
    rw [gap_step] at g
    rw [abs_le] at ih ⊢
    constructor <;> linarith

def dir (K d t : ℕ) := direction K d t d

theorem chord_test (k : 1 ≤ K) (m : i ≤ d) (p : s < 2^d) (q : t < 2^d) :
    (head d i s = head d i t → ‖dir K d s - dir K d t‖ ≤ 2/7*gap K i) ∧
    (head d i s ≠ head d i t → 3/2*gap K i < ‖dir K d s - dir K d t‖) := by
  have h := tail_error k d i (d-i) s t
  rw [Nat.add_sub_of_le m,abs_le] at h
  unfold dir
  constructor
  · intro e
    rw [head_equal K m e,sub_self,norm_zero] at h
    linarith [gap_lo k d]
  intro e
  linarith [gap_lo k i,gap_lo k d,split_gap k m p q e]

theorem dir_near (k : 1 ≤ K) (d t : ℕ) :
    ‖dir K d t - 1‖ ≤ 2/(7*K) := by
  have a (j) : direction K d 0 j = 1 := by
    induction j with
    | zero => rfl
    | succ j ih => simp [direction,ih,twist,digit,head]
  have h := tail_error k d 0 d t 0
  rw [Nat.zero_add,a,a,direction,sub_self,norm_zero,sub_zero,abs_of_nonneg (norm_nonneg _)] at h
  apply h.trans
  have e : 2/(7*(K:ℝ)) = 2/7*gap K 0 := by simp [gap,den];ring
  rw [e]
  linarith [gap_lo k d]

end
end EpsNets3D.Transversals.UnitBall
