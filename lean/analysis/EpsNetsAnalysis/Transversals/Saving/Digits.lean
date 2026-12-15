module

public import EpsNetsAnalysis.Transversals.Saving.Bill
public import EpsNetsAnalysis.Transversals.Slice.Short

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


open Precision

theorem short_span {x y : ℝ} (a : Short b x) (d : Short b y) (s : y < x) :
    log (x-y) ≤ (b+1:ℝ)*log 2 ∧ -2*b*log 2 ≤ log (x-y) := by
  have p := sub_pos.mpr s
  have g := Slice.short_abs a
  have t := Slice.short_abs d
  have j := Slice.short_gap a d s.ne'
  rw [abs_of_pos p] at j
  have v : x-y ≤ 2*Slice.base b := by
    linarith only [le_abs_self x,neg_le_abs y,g,t]
  unfold Slice.base at v j
  have u := log_le_log p v
  have m := log_nonneg j
  rw [log_mul (by norm_num) (by positivity),log_pow] at u
  rw [log_mul p.ne' (by positivity),log_pow,log_pow] at m
  push_cast at m
  exact ⟨by linarith only [u],by linarith only [m]⟩

theorem digits {I : Type} {T : Finset I} {V : I → ℝ} (p : 4 ≤ N) (c : 0 < C)
    (a : ∀ x ∈ T,Short (Multi.bitsAt C N) (V x)) :
    Spread T V ((N:ℝ)^(C+1)) := by
  intro x v y t i q j g s l
  have m := (short_span (a x v) (a y t) s).1
  have h := (short_span (a i q) (a j g) l).2
  have u : (4:ℝ) ≤ N := by exact_mod_cast p
  have e : (1:ℝ) ≤ N := by linarith
  have b : (Multi.bitsAt C N:ℝ) ≤ (N:ℝ)^C := Nat.floor_le (by positivity)
  have d := one_le_rpow e c.le
  have r := mul_le_mul_of_nonneg_left
    (log_le_sub_one_of_pos (show (0:ℝ)<2 by norm_num))
    (show 0 ≤ 3*(Multi.bitsAt C N:ℝ)+1 by positivity)
  rw [rpow_add_one (by linarith : (0:ℝ) < N).ne']
  linarith only [m,h,r,b,d,mul_le_mul_of_nonneg_left u (show 0 ≤ (N:ℝ)^C by positivity)]

end
end EpsNets3D.Transversals.Saving
