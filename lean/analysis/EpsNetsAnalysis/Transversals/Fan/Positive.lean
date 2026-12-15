module

public import EpsNetsAnalysis.Transversals.Vander.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}

open PowerSlice CurveOrder Shallow
variable {n N m : ℕ} {P : I → Test m} {c : Design} {w u : ℝ} {F : Vander.Panel b}


theorem price_nonneg (e : 0 < b) (w₀ : 1 ≤ w) (t : Fit c n N (w*(b*b)*2)) :
    0 ≤ Vander.price c m b n w := by
  have b₁ : (1:ℝ) ≤ b := by exact_mod_cast e
  have x := one_le_mul_of_one_le_of_one_le w₀ (one_le_mul_of_one_le_of_one_le b₁ b₁)
  have r := t.regime.pos
  have l := ShortWindows.rate_pos m n
  have g : 1 ≤ w*(b*b)*2*2*2*2*3 := by linarith
  have y := Shell.nonnegative r t.regime.nonempty g t.slack_pos.le
    t.small t.large m n c.L c.L
  have p := zero_lt_one.trans_le w₀
  have z := t.slack_pos
  have h := t.early
  have h₀ := t.border
  have k := t.small.trans_le t.large
  have z₀ := Rim.choices_pos n
  have z₂ : 0 < Raffle.repairRate m 4 := zero_lt_one.trans_le (Raffle.rate_one m 4)
  have y₁ := Occurrences.positive (q:=w*(b*b)*2*PowerSlice.capacity (Vander.margin b n))
    (mul_pos t.pos (zero_lt_one.trans_le (PowerSlice.width_pos _)))
    zero_le_one m (length n) c.L
  have y₂ := Occurrences.positive (q:=w*(b*b)*2*2*2*Rim.choices n*2)
    (by positivity) h₀ m (length n) c.L
  unfold Vander.price Design.allFee Design.nearFee Design.fee Rim.totalFee Shell.insideFee
    Shell.stageFee Shell.earlyFee Rim.boundaryFee Rim.columnFee Rim.netFee Shell.windowFee
    Octant.stripRate Drops.allowance
  refine mul_nonneg (by positivity) (add_nonneg
    (mul_nonneg r.le (mul_nonneg (Nat.cast_nonneg _) y₁.le))
    (add_nonneg ?_ (add_nonneg ?_ ?_)))
  · positivity
  · refine mul_nonneg (by norm_num) (add_nonneg (add_nonneg ?_ ?_)
      (mul_nonneg y (Nat.cast_nonneg _)))
    · positivity
    · positivity
  · refine mul_nonneg z₀.le (add_nonneg ?_
      (mul_nonneg r.le (mul_nonneg (Nat.cast_nonneg _) y₂.le)))
    positivity

end
end EpsNets3D.Transversals.Fan
