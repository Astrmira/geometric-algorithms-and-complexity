module

public import EpsNetsAnalysis.Transversals.Treetop.Gap
public import EpsNetsAnalysis.Transversals.Treetop.Forest
public import EpsNetsAnalysis.Transversals.Treetop.Spacing

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

namespace Choice

variable {H G : Gauge} {k : ℕ} {a b d z : Fin k} {p q x y r : ℝ}


open Bend

theorem offset (H : Gauge) (a b d : Fin k) (i : Jet) (p q : ℝ) :
    (normal i (p*time H a b) (q*time H a b^2)).pair (symbol H d).off =
      gap H p q a b d + 2*num a*num d-(num a)^2 := by
  have h := (base_pos H d).ne'
  have r := H.pos.ne'
  simp only [normal,R.pair,symbol,Mark.off,gap,dist2,ratio]
  field_simp
  ring

theorem interpolation (H : Gauge) (h : a < b) (d : Fin k) (i : Jet) (p q : ℝ) :
    (normal i (p*time H a b) (q*time H a b^2)).pair
      (residue (symbol H a) (symbol H b) (symbol H d)
        (symbol H a).off (symbol H b).off (symbol H d).off) =
    gap H p q a b d-gap H p q a b a-
      (num d-num a)*((gap H p q a b b-gap H p q a b a)/(num b-num a)) := by
  rw [residue,chord,R.pair_diff,R.pair_diff,R.pair_scale,R.pair_scale,R.pair_diff,
    offset,offset,offset]
  have m : 0 < num b-num a := zero_lt_one.trans_le (rise h)
  simp only [symbol]
  field_simp
  ring

theorem slope_bound (h : a < b) (z : |x| ≤ 1/16) (w : |y| ≤ 1/16) :
    |(y-x)/(num b-num a)| ≤ 1/8 := by
  rw [abs_div,abs_of_pos (zero_lt_one.trans_le (rise h)),
    div_le_iff₀ (zero_lt_one.trans_le (rise h))]
  exact (abs_sub _ _).trans (by linarith only [z,w,rise h])

theorem strict (t : Ready H k) (h : a < b) (i : Jet)
    (u : |p-1| ≤ H.lo 11) (v : |q-1| ≤ H.lo 11) (l : d ≠ a) (w : d ≠ b) :
    G.lo 16 ≤ (normal i (p*time H a b) (q*time H a b^2)).pair
      (residue (symbol H a) (symbol H b) (symbol H d)
        (symbol H a).off (symbol H b).off (symbol H d).off) := by
  rw [interpolation H h]
  have y := gap_high t a b u v
  have x : |gap H p q a b a| ≤ 1/16 := by
    simpa [dist2] using gap_low t h a u v
  have r : dist2 a d-1/16 ≤ gap H p q a b d := by
    rcases lt_or_gt_of_ne w with e|e
    · linarith only [(abs_le.mp (gap_low t e a u v)).1]
    linarith only [gap_after h e u v]
  have m := slope_bound h x y
  have s := mul_le_mul_of_nonneg_left m (abs_nonneg (num d-num a))
  rw [← abs_mul] at s
  have l₀ := far (Ne.symm l)
  have k₀ : |num d-num a| ≤ dist2 a d := by
    rw [dist2,← sq_abs]
    nlinarith only [l₀]
  linarith only [r,(abs_le.mp x).2,(abs_le.mp s).2,k₀,lower (Ne.symm l),G.small1 15]

theorem step (h : a < b) : G.Low ((symbol H b).b-(symbol H a).b) 0 :=
  low_pos (rise h)

end Choice

end
end EpsNets3D.Transversals.Treetop
