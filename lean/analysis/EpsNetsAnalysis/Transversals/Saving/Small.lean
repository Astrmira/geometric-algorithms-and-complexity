module

public import EpsNetsAnalysis.Transversals.Saving.Order

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


variable {s d i j : ℕ} {F G : ℕ → ℕ → ℝ} {k : ℝ}
open CurveOrder

theorem Size.drop (e : Size z L) {k : ℕ} (p : i ≤ j) (q : i ≤ 1000) :
    (z:ℝ)^i*Drops.allowance k L ((z:ℝ)^j) ≤ (2*k:ℝ)*L := by
  have v := pow_pos e.nz j
  have m : (z:ℝ)^i*((L:ℝ)/(z:ℝ)^j) ≤ L := by
    rw [←mul_div_assoc,div_le_iff₀ v,mul_comm]
    exact mul_le_mul_of_nonneg_left (e.cmp p) e.pos.le
  unfold Drops.allowance
  linarith only [mul_le_mul_of_nonneg_left m (Nat.cast_nonneg (α:=ℝ) k),
    mul_le_mul_of_nonneg_left (e.pad q) (Nat.cast_nonneg (α:=ℝ) k)]

theorem window (d n s : ℕ) (p : 0 < w) (a : 0 < k)
    (f : ∀ z L,Size z L → (z:ℝ)^104*F z L ≤ k*L) :
    Bound s 0 (fun z L => Shell.windowFee d n L ((z:ℝ)^4) w ((z:ℝ)^100) (F z L)) := by
  have r := ShortWindows.rate_pos d n
  refine ⟨2*w*ShortWindows.rate d n*k,by positivity,fun z L e _ => ?_⟩
  unfold Shell.windowFee
  rw [pow_zero,mul_one]
  have t := mul_le_mul_of_nonneg_left (f z L e)
    (show 0 ≤ 2*w*ShortWindows.rate d n*L by positivity)
  linarith only [t]

theorem fixed_window (d n s : ℕ) (p : 0 < w) (a : 0 < k) :
    Bound s 0 (fun z L => Shell.windowFee d n L ((z:ℝ)^4) w ((z:ℝ)^100) k) := by
  refine window d n s p a (fun z L e => ?_)
  rw [mul_comm]
  exact mul_le_mul_of_nonneg_left (e.pad (by decide)) a.le

theorem drop_window (d n s : ℕ) (p : 0 < w) (h : 104 ≤ j) {m : ℕ} (a : 0 < m) :
    Bound s 0 (fun z L => Shell.windowFee d n L ((z:ℝ)^4) w ((z:ℝ)^100)
      (Drops.allowance m L ((z:ℝ)^j))) :=
  window d n s p (by positivity : (0:ℝ)<2*m) (fun _ _ e => e.drop h (by decide))

theorem small_net (d s : ℕ) (p : 0 < w)
    (f : ∀ z L,Size z L → F z L ≤ (z:ℝ)^401) :
    Bound s 0 (fun z L => (z:ℝ)^4*(L*Occurrences.chargeRate d s L w (F z L))) := by
  have a := Occurrences.factor_pos s
  have r := Occurrences.repair_pos d s
  refine ⟨2*w*Occurrences.factor s*Occurrences.repair d s,by positivity,fun z L e g => ?_⟩
  have t : Occurrences.overhead s L + F z L ≤ 2*(z:ℝ)^401 :=
    by linarith only [e.overhead g,f z L e,e.cmp (show 90 ≤ 401 by decide)]
  have m := mul_le_mul_of_nonneg_left t (show 0 ≤ (z:ℝ)^4 by positivity)
  have v : (z:ℝ)^4*(Occurrences.overhead s L + F z L) ≤ 2*L := by
    linarith only [m,e.pad (show 405 ≤ 1000 by decide)]
  unfold Occurrences.chargeRate
  rw [pow_zero,mul_one]
  linarith only [mul_le_mul_of_nonneg_left v
    (show 0 ≤ w*Occurrences.factor s*Occurrences.repair d s*L by positivity)]

end
end EpsNets3D.Transversals.Saving
