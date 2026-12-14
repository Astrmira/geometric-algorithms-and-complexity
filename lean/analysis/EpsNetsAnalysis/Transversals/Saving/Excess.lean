module

public import EpsNetsAnalysis.Transversals.Saving.Small

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


variable {s d i j : ℕ} {F G : ℕ → ℕ → ℝ} {k : ℝ}
open CurveOrder

def bump (w : ℝ) := 1+2*(|log (w*256)|+2)

theorem bump_pos (w : ℝ) : 0 < bump w := by unfold bump;positivity

theorem Size.surcharge (e : Size z L) (p : 0 < w) :
    1+2*log (w*L*256*exp ((z:ℝ)^200)) ≤ bump w*(z:ℝ)^200 := by
  have a := e.pos
  rw [show w*L*256=w*256*L by ring,log_mul (by positivity) (exp_pos _).ne',
    log_exp,log_mul (by positivity) a.ne']
  have f := le_mul_of_one_le_right (abs_nonneg (log (w*256))) (e.large 200)
  unfold bump
  linarith only [f,le_abs_self (log (w*256)),e.large 200,e.low,
    e.cmp (show 66 ≤ 200 by decide)]

def constant (d s : ℕ) (w : ℝ) :=
  2+w*256*Occurrences.factor s*Occurrences.repair d s*bump w

theorem constant_pos (d s : ℕ) (p : 0 < w) : 0 < constant d s w := by
  have r := Occurrences.repair_pos d s
  have a := Occurrences.factor_pos s
  have b := bump_pos w
  unfold constant
  positivity

theorem Size.adaptive (e : Size z L) (p : 0 < w) (h : (s:ℝ)+2 ≤ z) (d : ℕ) :
    Adaptive.price d s L (w*L*256) (exp ((z:ℝ)^200)) ≤
      constant d s w*L*(z:ℝ)^290 := by
  have r := Occurrences.repair_pos d s
  have a := Occurrences.factor_pos s
  have b := bump_pos w
  have n : 0 ≤ Occurrences.overhead s L := by linarith [Occurrences.overhead_pos s L]
  have v := (mul_le_mul_of_nonneg_left (e.surcharge p) n).trans
    (mul_le_mul_of_nonneg_right (e.overhead h) (by positivity))
  have t := mul_le_mul_of_nonneg_left v
    (show 0 ≤ w*256*Occurrences.factor s*Occurrences.repair d s*L by positivity)
  have y := one_le_mul_of_one_le_of_one_le e.first (e.large 290)
  unfold Adaptive.price Adaptive.surcharge Occurrences.chargeRate constant
  linarith only [t,y]

theorem excess (d n : ℕ) (p : 0 < w) :
    Bound (length n) 0 (fun z L => Shell.fee d n L L ((z:ℝ)^4) w
      ((z:ℝ)^400) ((z:ℝ)^200)) := by
  have r := constant_pos d (length n) p
  refine ⟨constant d (length n) w*12,by positivity,fun z L e h => ?_⟩
  have u := e.drop (k:=6) (show 294 ≤ 400 by decide) (by decide)
  have q : 0 ≤ Drops.allowance 6 L ((z:ℝ)^400) := by unfold Drops.allowance;positivity
  have m := mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_right (e.adaptive p h d) q)
    (show 0 ≤ (z:ℝ)^4 by positivity)
  unfold Shell.fee
  rw [pow_zero,mul_one]
  push_cast at u
  linarith only [m,mul_le_mul_of_nonneg_left u
    (show 0 ≤ constant d (length n) w*L by positivity)]

end
end EpsNets3D.Transversals.Saving
