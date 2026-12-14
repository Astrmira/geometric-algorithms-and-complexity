module

public import EpsNetsAnalysis.Transversals.Saving.Flat
public import EpsNetsAnalysis.Transversals.Saving.Excess

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


variable {s d i j : ℕ} {F G : ℕ → ℕ → ℝ} {k : ℝ}
open CurveOrder

theorem constant_layer (s : ℕ) (p : 0 < w) : Bound s 0 (fun _ L => w*(L:ℝ)^2) :=
  ⟨w,p,fun _ _ _ _ => by simp⟩

theorem delayed (d n : ℕ) (p : 0 < w) :
    Bound (length n) 0 (fun z L => Shell.unitFee d n L L L ((z:ℝ)^4) w
      ((z:ℝ)^100) ((z:ℝ)^400) ((z:ℝ)^200)) := by
  have r : 0 < ShortWindows.lateFee d n (w*3) := by
    have t := ShortWindows.rate_pos d n
    unfold ShortWindows.lateFee Cross.rate
    positivity
  exact ((drop_window d n (length n) (show 0 < w*3 by positivity)
    (show 104 ≤ 200 by decide) (show 0 < 6 by decide)).add
    (excess d n (by positivity : 0 < w*3))).add (constant_layer _ r)

theorem stages (d n : ℕ) (p : 0 < w) :
    Bound (length n) 2 (fun z L => Shell.stageFee d n L L L (z^2) ((z:ℝ)^4) w
      ((z:ℝ)^100) (4*L/(z:ℝ)^2) ((z:ℝ)^400) ((z:ℝ)^200)) := by
  have u : 0 < w*3 := by positivity
  exact ((flat d (length n) u (show 2+2=4 from rfl)).add
    ((fixed_window d n _ u (by norm_num : (0:ℝ)<9)).raise (show 0 ≤ 2 by decide))).add
    (((delayed d n (show 0 < w*3*4 by positivity)).scale (by norm_num : (0:ℝ) < 4)).twice)

theorem boundary (d n : ℕ) (p : 0 < w) :
    Bound (length n) 0 (fun z L => Rim.boundaryFee d n L L L ((z:ℝ)^4)
      w ((z:ℝ)^100) ((z:ℝ)^401) ((z:ℝ)^400)) := by
  have a := Rim.choices_pos n
  have u : 0 < w*Rim.choices n*2 := by positivity
  exact ((drop_window d n (length n) u (show 104 ≤ 400 by decide)
    (show 0 < 2 by decide)).add (small_net (F:=fun z _ => (z:ℝ)^401)
      d (length n) u (fun _ _ _ => le_rfl))).scale a

theorem middle (d n : ℕ) (p : 0 < w) :
    Bound (length n) 2 (fun z L => (scale z L).fee d n w) := by
  exact ((fixed_window d n (length n) (show 0 < w*2 by positivity)
    (by norm_num : (0:ℝ) < 4)).raise (show 0 ≤ 2 by decide)).add
      (((stages d n (show 0 < w*2*2*2 by positivity)).scale (by norm_num : (0:ℝ) < 2)).add
        ((boundary d n (show 0 < w*2*2 by positivity)).raise (show 0 ≤ 2 by decide)))

theorem slices (d n : ℕ) (p : 0 < w) (τ : ℝ) :
    Bound (length n) 2 (fun z L => (scale z L).allFee d n w τ) := by
  have a := zero_lt_one.trans_le (width_pos τ)
  have u : 0 < w*2*capacity τ := by positivity
  exact ((small_net (F:=fun _ _ => 1) d (length n) u (fun _ _ e =>
    e.large 401)).raise (show 0 ≤ 2 by decide)).add (middle d n (show 0 < w*2 by positivity))

end
end EpsNets3D.Transversals.Saving
