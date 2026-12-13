module

public import EpsNetsAnalysis.TwoB.Core

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


/-- 层号从 0 开始，ack k j 对应笔记中 A_{k+1}(j)。
    正整数自变量取双倍、幂、幂塔等经典递推。 -/
def ack : ℕ → ℕ → ℕ
  | 0 => fun j => 2*j
  | k+1 => Nat.rec 1 (fun _ t => ack k t)

theorem ack_base (j : ℕ) : ack 0 j = 2*j := rfl

theorem ack_zero (k : ℕ) : ack (k+1) 0 = 1 := rfl

theorem ack_step (k j : ℕ) :
    ack (k+1) (j+1) = ack k (ack (k+1) j) := rfl

theorem ack_one (k : ℕ) : ack k 1 = 2 := by
  induction k with
  | zero => rfl
  | succ k ih => rw [ack_step,ack_zero,ih]

theorem ack_two (k : ℕ) : ack k 2 = 4 := by
  induction k with
  | zero => rfl
  | succ k ih => rw [ack_step,ack_one,ih]

theorem ack_three (k : ℕ) : ack (k+1) 3 = ack k 4 := by rw [ack_step,ack_two]

theorem ack_four (k : ℕ) : ack (k+1) 4 = ack k (ack k 4) := by rw [ack_step,ack_three]

theorem ack_double (k j : ℕ) : 2*j ≤ ack k j := by
  induction k generalizing j with
  | zero => exact le_rfl
  | succ k ih =>
    induction j with
    | zero => exact Nat.zero_le _
    | succ j hu =>
      rw [ack_step]
      apply le_trans _ (ih _)
      cases j with
      | zero => rw [ack_zero]
      | succ j => omega

theorem ack_inc (k j : ℕ) : 2*ack (k+1) j ≤ ack (k+1) (j+1) := by
  rw [ack_step]
  exact ack_double _ _

theorem ack_shift (k j b : ℕ) : 2^b * ack (k+1) j ≤ ack (k+1) (j+b) := by
  induction b with
  | zero => simp
  | succ b ih =>
    rw [pow_succ',mul_assoc]
    exact le_trans (Nat.mul_le_mul_left _ ih) (ack_inc _ _)

theorem ack_exp (k j : ℕ) : 2^j ≤ ack (k+1) j := by
  simpa only [ack_zero,zero_add,mul_one] using ack_shift k 0 j

theorem ack_mono (k : ℕ) : Monotone (ack k) := by
  apply monotone_nat_of_le_succ
  intro j
  cases k with
  | zero => simp only [ack_base]; omega
  | succ k => exact le_trans (by omega) (ack_inc k j)

theorem ack4_ge (k : ℕ) : 8 * 2^k ≤ ack k 4 := by
  induction k with
  | zero => exact le_refl _
  | succ k ih =>
    rw [ack_four, pow_succ, ← mul_assoc, mul_comm _ 2]
    exact le_trans (Nat.mul_le_mul_left _ ih) (ack_double _ _)

theorem ack32 (k : ℕ) : 32 * ack (k+1) 4 ≤ ack (k+2) 4 := by
  have b : 4 + 5 ≤ ack (k+1) 4 := (by norm_num : 4+5 ≤ 2^4).trans (ack_exp k 4)
  rw [ack_four (k+1)]
  exact le_trans (ack_shift k 4 5) (ack_mono _ b)

theorem nat_le_two_pow (n : ℕ) : n ≤ 2^n := by
  induction n with
  | zero => norm_num
  | succ n ih =>
    rw [pow_succ]
    have h : 0 < 2^n := by positivity
    omega

theorem five_le_pow (n : ℕ) (h : 5 ≤ n) : 5*n ≤ 2^n := by
  induction n, h using Nat.le_induction with
  | base => norm_num
  | succ n h ih => rw [pow_succ]; omega

/-- 端口数的归纳上界。w 是真实端口宽度。 -/
def PortBound (r w f : ℕ) : Prop :=
  if r = 0 then f ≤ 2 else f ≤ ack r (4*w)

theorem PortBound.root (r w : ℕ) (h : 0 < w) : PortBound r w 2 := by
  unfold PortBound
  split
  · exact le_rfl
  · exact le_trans (by omega) (ack_double _ _)

theorem PortBound.next {r w f g : ℕ} (a : PortBound (r+1) w f)
    (b : PortBound r f g) (h : 0 < w) : PortBound (r+1) (w+1) (g*f) := by
  simp only [PortBound,Nat.succ_ne_zero,↓reduceIte] at a ⊢
  cases r with
  | zero =>
    have hb : g ≤ 2 := by simpa [PortBound] using b
    exact le_trans (Nat.mul_le_mul hb a)
      ((ack_inc 0 _).trans (ack_mono _ (by omega)))
  | succ k =>
    have hb : g ≤ ack (k+1) (4*f) := by simpa [PortBound] using b
    let t := ack (k+2) (4*w)
    have tp : 5 ≤ t := le_trans (by omega) (ack_double _ _)
    have ba : 4*f+f ≤ ack (k+1) t :=
      le_trans (show 4*f+f ≤ 5*t by change f ≤ t at a; omega)
       ((five_le_pow t tp).trans (ack_exp k t))
    calc
      g*f ≤ 2^f * ack (k+1) (4*f) := by rw [mul_comm g]; exact Nat.mul_le_mul (nat_le_two_pow f) hb
      _ ≤ ack (k+1) (4*f+f) := ack_shift _ _ _
      _ ≤ ack (k+1) (ack (k+1) t) := ack_mono _ ba
      _ = ack (k+2) (4*w+1+1) := by rw [ack_step (k+1),ack_step (k+1)]
      _ ≤ ack (k+2) (4*(w+1)) := ack_mono _ (by omega)

theorem PortBound.quant {r f : ℕ} (h : PortBound r (2*2^r) f) (hr : 0 < r) :
    32*f ≤ ack (r+3) 3 := by
  rw [ack_three (r+2)]
  have b : f ≤ ack r (4*(2*2^r)) := by simpa [PortBound,hr.ne'] using h
  have u : f ≤ ack (r+1) 4 := by
    rw [ack_four]
    exact b.trans (ack_mono _ (by rw [← mul_assoc]; exact ack4_ge _))
  exact le_trans (Nat.mul_le_mul_left 32 u) (ack32 r)

theorem ack3_mono : Monotone fun k => ack k 3 := by
  apply monotone_nat_of_le_succ
  intro k
  rw [ack_three]
  exact ack_mono _ (by decide)

theorem ack_reaches (x : ℝ) : ∃ k, x ≤ (ack k 3 : ℝ) := by
  obtain ⟨m,h⟩ := exists_nat_gt x
  refine ⟨m+1,h.le.trans ?_⟩
  rw [ack_three]
  have p := nat_le_two_pow m
  have b : m ≤ ack m 4 := le_trans (by omega) (ack4_ge m)
  exact_mod_cast b

/-- α(x) 为最小的正层号 d，使 A_d(3) 至少为 x。 -/
def invAck (x : ℝ) : ℕ := Nat.find (ack_reaches x) + 1

theorem invAck_spec (x : ℝ) : x ≤ (ack (invAck x - 1) 3 : ℝ) := by
  unfold invAck
  rw [Nat.add_sub_cancel]
  exact Nat.find_spec (ack_reaches x)

theorem invAck_gt {x : ℝ} {k : ℕ} : k+1 < invAck x ↔ (ack k 3 : ℝ) < x := by
  constructor
  · intro h
    by_contra! a
    exact h.not_ge (Nat.succ_le_succ (Nat.find_min' (ack_reaches x) a))
  · intro h
    by_contra! a
    have g := ack3_mono (show invAck x - 1 ≤ k by omega)
    have e : (ack (invAck x - 1) 3 : ℝ) ≤ ack k 3 := by exact_mod_cast g
    exact h.not_ge ((invAck_spec x).trans e)

end
end EpsNets3D.TwoB
