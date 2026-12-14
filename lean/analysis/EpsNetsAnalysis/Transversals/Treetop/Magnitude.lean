module

public import EpsNetsAnalysis.Transversals.Treetop.Error

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}


namespace Gauge

def cut (H : Gauge) (d : ℕ) : Gauge := ⟨H.r,H.large,d⟩

theorem Ap.trim (e : H.Ap x u a) (k : a+b ≤ H.depth) : |x-u| ≤ H.lo b :=
  e.err.trans (shift k)

theorem Ap.to_const (e : H.Ap x u a) (k : a+(b+1) ≤ H.depth) (t : |u-v| ≤ H.lo (b+1)) :
    |x-v| ≤ H.lo b := by
  refine (abs_sub_le _ u _).trans ((add_le_add (e.trim k) t).trans ?_)
  rw [← two_mul]
  exact H.half_lo b

theorem spread (H : Gauge) (a : ℕ) : H.lo (a+1)*H.r = H.lo a := by
  simpa [add_comm] using H.cancel 1 a

theorem h_add (H : Gauge) (a : ℕ) : 4*H.hi a ≤ H.hi (a+1) := by
  rw [hs,mul_comm]
  exact mul_le_mul_of_nonneg_left H.large (H.hp _).le

theorem l_add (H : Gauge) (a : ℕ) : 4*H.lo (a+1) ≤ H.lo a := by
  rw [mul_comm]
  exact (mul_le_mul_of_nonneg_left H.large (H.lp _).le).trans_eq (H.spread a)

theorem small1 (H : Gauge) (a : ℕ) : H.lo (a+1) ≤ 1/4 := by
  linarith only [H.l_add a,H.l1 a]

theorem ls (H : Gauge) (a : ℕ) : H.lo (a+1) = H.lo a / H.r :=
  (eq_div_iff H.pos.ne').mpr (H.spread _)

theorem lo_times (H : Gauge) (a : ℕ) : H.lo a * H.hi a = 1 :=
  inv_mul_cancel₀ (H.hp _).ne'

theorem low_square (h : H.Low x a) : H.lo (a+a) ≤ x^2 := by
  have d := h.mul h
  rw [Low,← pow_two,abs_of_nonneg (sq_nonneg _)] at d
  exact d

theorem lo_eq (H : Gauge) (a : ℕ) : H.lo a = 1/H.r^a := (one_div _).symm

theorem up_const (h : |x| ≤ H.r) : H.Up x 1 := by rwa [Up,ho]

theorem up_pos (e : 0 ≤ x) (f : x ≤ H.r) : H.Up x 1 :=
  up_const ((abs_of_nonneg e).trans_le f)

theorem low_pos (e : 1 ≤ x) : H.Low x 0 :=
  Low.of_pos ((H.lz).trans_le e)

theorem inv_low (h : H.Up x a) (n : x ≠ 0) : H.Low x⁻¹ a := by
  rw [Low,abs_inv,lo]
  exact (inv_le_inv₀ (H.hp _) (abs_pos.mpr n)).mpr h

theorem δpow (H : Gauge) (n : ℕ) : H.δ^n = H.lo (n*H.depth) := by
  rw [δ,lo,inv_pow,lo,hi,hi,mul_comm n,pow_mul]

theorem low_mul {e f : ℕ} (l : H.lo e ≤ x) (r : H.lo f ≤ y) : H.lo (e+f) ≤ x*y := by
  rw [la]
  exact mul_le_mul l r (H.lp _).le ((H.lp _).le.trans l)

theorem sub_bound (e : |x-1| ≤ H.lo (a+1)) : 1/2 ≤ x ∧ x ≤ 2 := by
  constructor <;> linarith only [(abs_le.mp e).1,(abs_le.mp e).2,H.small1 a]

end Gauge

end
end EpsNets3D.Transversals.Treetop
