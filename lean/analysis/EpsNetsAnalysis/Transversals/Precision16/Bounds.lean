module

public import EpsNetsAnalysis.Transversals.Precision16.Core
public import EpsNetsAnalysis.Transversals.Result16.Corollaries

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16 Fusion16 Polar16 Packet Window16 Tower
variable {d D N k h j r C u : ℕ} {w a x y z ξ δ T : ℝ} {R : Rates ξ}

def cap (d : ℕ) : ℕ := 2^(2*d^2)
def radix (C d : ℕ) : ℕ := 2^(C*d)

theorem cap_big (d : ℕ) : (d:ℝ)^2 ≤ log (cap d) := by
  rw [cap,Nat.cast_pow,log_pow]
  push_cast
  linarith only [mul_le_mul_of_nonneg_left Navigation16.log_floor (sq_nonneg (d:ℝ))]

theorem above (d : ℕ) : d ≤ cap d := by
  have p := log_le_sub_one_of_pos (by unfold cap;positivity : (0:ℝ)<cap d)
  have a : (d:ℝ) ≤ (d:ℝ)^2 := by exact_mod_cast (Nat.le_self_pow (by decide : 2 ≠ 0) d)
  exact Nat.cast_le.mp (by linarith only [a,p,cap_big d] : (d:ℝ) ≤ cap d)

theorem enough (p : 300 ≤ C) : cap d ≤ (radix C d)^d := by
  rw [cap,radix,←pow_mul,mul_assoc,←sq]
  exact Nat.pow_le_pow_right (by decide) (Nat.mul_le_mul_right _ (by omega))

theorem huge (p : 300 ≤ C) : 150*(d:ℝ) ≤ log (radix C d) := by
  have a : (300:ℝ) ≤ C := by exact_mod_cast p
  rw [radix,Nat.cast_pow,log_pow]
  push_cast
  have w := mul_le_mul_of_nonneg_left Navigation16.log_floor (Nat.cast_nonneg (α:=ℝ) C)
  linarith only [mul_le_mul_of_nonneg_right (by linarith only [a,w] : 150 ≤ (C:ℝ)*log 2)
    (Nat.cast_nonneg (α:=ℝ) d)]

theorem large (p : 300 ≤ C) : d ≤ radix C d := by
  have t := log_le_sub_one_of_pos (by unfold radix;positivity : (0:ℝ)<radix C d)
  exact Nat.cast_le.mp (by linarith [huge (d:=d) p,Nat.cast_nonneg (α:=ℝ) d] :
    (d:ℝ) ≤ radix C d)

theorem logarithm (p : 8*log R.b ≤ C) : 4*(d:ℝ)*log R.b ≤ log (radix C d) := by
  rw [radix,Nat.cast_pow,log_pow]
  push_cast
  have w := mul_le_mul_of_nonneg_left Navigation16.log_floor (Nat.cast_nonneg (α:=ℝ) C)
  linarith only [mul_le_mul_of_nonneg_right (by linarith only [p,w] : 4*log R.b ≤ (C:ℝ)*log 2)
    (Nat.cast_nonneg (α:=ℝ) d)]

theorem at_cap (l : 0 < d) (p : 1 ≤ w) :
    base d (cap d) w = leading d (min (kappa d) w) := by
  have s : (1:ℝ) ≤ d := by exact_mod_cast l
  have t : (1:ℝ) ≤ min (kappa d) w := le_min (s.trans (axes d)) p
  have b := log_le_log (zero_lt_one.trans_le t) (min_le_left ..)
  have y := (exponential_cap l).trans (mul_le_mul_of_nonneg_left
    (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3)) (Nat.cast_nonneg _))
  unfold base
  apply min_eq_left
  apply le_trans _ (cap_big d)
  unfold leading
  linarith only [mul_le_mul_of_nonneg_left (b.trans y) (Nat.cast_nonneg (α:=ℝ) d)]

end
end EpsNets3D.Transversals.Precision16
