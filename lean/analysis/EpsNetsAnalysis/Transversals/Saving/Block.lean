module

public import EpsNetsAnalysis.Transversals.Turns.Integral
public import EpsNetsAnalysis.Transversals.Multi.Corollary

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


def block (z : ℕ) := (z^12)^(8*z^44)*z^401

/-- 按完整时间树的叶块向上取整；取整误差至多为一个块。 -/
def height (A : ℝ) (N z : ℕ) :=
  (⌊A*log N/(block z:ℝ)⌋₊+1)*block z

def steps (z L : ℕ) := L/z+1

def scale (z L : ℕ) : Design where
  L := L
  D := L
  R := steps (z^2) L
  Q := z^2
  M := (z:ℝ)^4
  K := (z:ℝ)^400
  K₀ := (z:ℝ)^200
  W := (z:ℝ)^401
  h := (z:ℝ)^100
  H := 4*L/(z:ℝ)^2
  H₀ := (z:ℝ)^401

def fan (z L : ℕ) : ℕ := 2^steps z L
def price (z L : ℕ) : ℝ := 4*L/(z:ℝ)

def unit (N : ℕ) : ℕ := ⌊Multi.powerFee N⌋₊

structure Size (z L : ℕ) : Prop where
  big : (1000:ℝ) ≤ z
  room : (z:ℝ)^1000 ≤ L
  low : log L ≤ (z:ℝ)^66

theorem Size.base (h : Size z L) : (1:ℝ) ≤ z := by linarith only [h.big]

theorem Size.nz (h : Size z L) : (0:ℝ) < z := zero_lt_one.trans_le h.base

theorem Size.large (h : Size z L) (i : ℕ) : 1 ≤ (z:ℝ)^i :=
  one_le_pow₀ h.base

theorem Size.cmp (h : Size z L) {i j : ℕ} (e : i ≤ j) : (z:ℝ)^i ≤ (z:ℝ)^j :=
  pow_le_pow_right₀ h.base e

theorem Size.pad (h : Size z L) {i : ℕ} (e : i ≤ 1000) : (z:ℝ)^i ≤ L :=
  (h.cmp e).trans h.room

theorem Size.first (h : Size z L) : (1:ℝ) ≤ L :=
  (h.large 1000).trans h.room

theorem Size.pos (h : Size z L) : (0:ℝ) < L := zero_lt_one.trans_le h.first

theorem Size.push (h : Size z L) {i j : ℕ} (e : i < j) :
    1000*(z:ℝ)^i ≤ (z:ℝ)^j := by
  apply le_trans _ (h.cmp (show i+1 ≤ j from e))
  rw [pow_succ,mul_comm]
  exact mul_le_mul_of_nonneg_left h.big (by positivity)

theorem block_pos (t : 0 < z) : 0 < block z := by unfold block;positivity

theorem log_block (t : 0 < z) :
    log (block z)=(96*(z:ℝ)^44+401)*log z := by
  unfold block
  push_cast
  rw [log_mul (by positivity) (by positivity),log_pow,log_pow,log_pow]
  push_cast
  ring

theorem short_block (e : (1000:ℝ) ≤ z) (u : (z:ℝ)^64 ≤ log (log N)) (r : 0 < log N) :
    (block z:ℝ) ≤ log N ∧ (z:ℝ)^1000 ≤ log N := by
  have a : (1:ℝ) ≤ z := by linarith
  have s : (0:ℝ) < z := zero_lt_one.trans_le a
  have t := Nat.cast_pos.mp s
  have v : log z ≤ z := by linarith [log_le_sub_one_of_pos s]
  have l : (z:ℝ)^44*(z:ℝ)^2 ≤ log (log N) := by
    rw [←pow_add]
    exact (pow_le_pow_right₀ a (by norm_num : 44+2 ≤ 64)).trans u
  constructor
  · rw [←log_le_log_iff (Nat.cast_pos.mpr (block_pos t)) r,log_block t]
    refine le_trans (mul_le_mul_of_nonneg_left v (by positivity)) (le_trans ?_ l)
    have f : 96*(z:ℝ)^44+401 ≤ z*(z:ℝ)^44 := by
      linarith only [one_le_pow₀ (n:=44) a,mul_le_mul_of_nonneg_right e
        (show 0 ≤ (z:ℝ)^44 by positivity)]
    linarith only [mul_le_mul_of_nonneg_right f s.le]
  rw [←log_le_log_iff (by positivity) r,log_pow]
  norm_num
  apply le_trans _ l
  have d : (1000:ℝ)*log z ≤ (z:ℝ)^2 := by
    nlinarith only [mul_le_mul_of_nonneg_right e s.le,v]
  exact d.trans (le_mul_of_one_le_left (by positivity) (one_le_pow₀ a))

end
end EpsNets3D.Transversals.Saving
