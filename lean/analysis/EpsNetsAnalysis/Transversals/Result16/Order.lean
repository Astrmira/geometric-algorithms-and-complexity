module

public import EpsNetsAnalysis.Transversals.Result16.Small

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


def order (d N : ℕ) := min ((d:ℝ)^2) (log N)

theorem basic (p : 0 < d) (q : 2 ≤ N) : 1/2 ≤ order d N := by
  have v : (1:ℝ) ≤ d := by exact_mod_cast p
  have g := log_le_log zero_lt_two (show (2:ℝ) ≤ N by exact_mod_cast q)
  exact le_min (by nlinarith) (by linarith [log_two_gt_d9])

theorem simplified (p : 0 < d) : totalBase d N ≤ order d N := by
  apply min_le_min _ le_rfl
  unfold leading
  have l := (exponential_cap p).trans (mul_le_mul_of_nonneg_left
    (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3)) (Nat.cast_nonneg (α:=ℝ) d))
  linarith only [mul_le_mul_of_nonneg_left l (Nat.cast_nonneg (α:=ℝ) d)]

theorem reverse (p : 6 ≤ d) : growth/6*order d N ≤ totalBase d N := by
  have a : growth ≤ 1 := by
    unfold growth
    linarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ)<32/25)]
  have c := mul_le_mul_of_nonneg_left (exponential p) (Nat.cast_nonneg (α:=ℝ) d)
  have y : 0 < growth/6 := div_pos growth_pos (by norm_num)
  apply le_min
  · unfold leading
    linarith only [c,mul_le_mul_of_nonneg_left (show order d N ≤ (d:ℝ)^2 from min_le_left ..) y.le]
  exact (mul_le_mul_of_nonneg_left (min_le_right ..) y.le).trans
    (mul_le_of_le_one_left (log_natCast_nonneg N) (by linarith))

theorem larger (p : 0 < d) (g : 1 ≤ k) : order (max d k) N ≤ (k:ℝ)^2*order d N := by
  have w : max d k ≤ k*d := max_le (Nat.le_mul_of_pos_left d g) (Nat.le_mul_of_pos_right k p)
  have l : (1:ℝ) ≤ k := by exact_mod_cast g
  rw [order,order,mul_min_of_nonneg _ _ (by positivity)]
  apply min_le_min
  · simpa [mul_pow] using pow_le_pow_left₀ (Nat.cast_nonneg _) (Nat.cast_le.mpr w : ((max d k:ℕ):ℝ) ≤ ↑(k*d)) 2
  exact le_mul_of_one_le_left (log_natCast_nonneg _) (one_le_pow₀ l)

theorem lower_small (p : 0 < d) (q : 2 ≤ N) (g : 1 ≤ k) (u : d < k ∨ N < k) :
    Example d N (kappa d) (min (growth/12) (1/(k:ℝ)^2)*order d N) ((N:ℝ)^285) := by
  have v : 0 < (k:ℝ) := Nat.cast_pos.mpr g
  have t : order d N ≤ (k:ℝ)^2 := by
    rcases u with h|h
    · exact (min_le_left ..).trans (pow_le_pow_left₀ (Nat.cast_nonneg _) (Nat.cast_le.mpr h.le) _)
    have c : (N:ℝ) ≤ k := Nat.cast_le.mpr h.le
    exact (min_le_right ..).trans ((log_le_sub_one_of_pos (Nat.cast_pos.mpr (by omega : 0<N))).trans (by nlinarith))
  have b := mul_le_mul (min_le_right (growth/12) (1/(k:ℝ)^2)) t
    (le_trans (by norm_num) (basic p q)) (by positivity)
  refine (collinear p q).mono le_rfl (b.trans ?_) le_rfl
  rw [div_mul_cancel₀ _ (by positivity)]

end
end EpsNets3D.Transversals.Navigation16
