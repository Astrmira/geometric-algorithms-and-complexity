module

public import EpsNetsAnalysis.Transversals.Precision16.Bounds

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16 Fusion16 Polar16 Packet Window16 Tower
variable {d D N k h j r C u : ℕ} {w a x y z ξ δ T : ℝ} {R : Rates ξ}

variable (l : Run R r D N k a w) (q : D ≤ d)
include l q

theorem scale_bound (e : 8*log R.b ≤ C) : R.b^k ≤ radix C d := by
  have p : 0 < R.b := zero_lt_one.trans_le R.wide
  apply (log_le_log_iff (pow_pos p _) (by unfold radix;positivity : (0:ℝ)<radix C d)).mp
  rw [log_pow]
  apply le_trans _ (logarithm e)
  exact mul_le_mul_of_nonneg_right (l.ksmall.trans
    (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr q) (by norm_num))) (log_nonneg R.wide)

/-- 参数规模由单个分块及表的系数控制，不使用站点总数作为精度。 -/
theorem sized (p : 300 ≤ C) (v : u ≤ 2*pairs r D) (t : Stock ξ D h j a)
    {P : Ensemble r D u j (h*seats R D k)} (b : Ready P (seats R D k) D) :
    P.Sized (radix C d) := by
  have y := q.trans (large p)
  have o := (l.fit_dim v).trans y
  have f := huge (d:=d) p
  have e : (D:ℝ) ≤ d := Nat.cast_le.mpr q
  have g : (0:ℝ)<radix C d := by unfold radix;positivity
  have m : 0 < blocks r D := by
    have x := l.toReadyDim.components_pos
    rw [components] at x
    exact Nat.pos_of_mul_pos_right x
  refine b.sized ?_ ?_ ?_ ?_ ?_
  · exact_mod_cast (show 4 ≤ radix C d by linarith [l.toReadyDim.dim])
  · apply (log_le_log_iff (pow_pos l.dpos _) g).mp
    rw [log_pow]
    norm_num
    linarith only [e,f,log_le_sub_one_of_pos l.dpos]
  · rw [Fintype.card_fin]
    apply (log_le_log_iff (Nat.cast_pos.mpr t.jp) g).mp
    linarith only [t.limited,f,e,log_natCast_nonneg D,l.dpos]
  · simp only [Axes,Ambient,Initial,Fintype.card_sum,Fintype.card_unit] at o
    apply Nat.cast_le.mpr
    simp only [Fintype.card_prod,Fintype.card_sum,Fintype.card_fin] at o
    rw [Fintype.card_prod,Fintype.card_fin,Fintype.card_fin]
    have a := Nat.mul_le_mul_right (4*r*2+2) (show 1 ≤ blocks r D from m)
    omega
  simp only [Axes,Ambient,Initial,Fintype.card_sum,Fintype.card_unit] at o
  apply Nat.cast_le.mpr
  simp only [Coordinates,Fintype.card_sum]
  omega

end
end EpsNets3D.Transversals.Precision16
