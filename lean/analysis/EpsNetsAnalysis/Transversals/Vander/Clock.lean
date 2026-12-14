module

public import EpsNetsAnalysis.Transversals.Vander.Corner
public import EpsNetsAnalysis.Transversals.Vander.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

def margin (b n : ℕ) := 1/((b:ℝ)+1)/(128*n*log 2)*fraction b

theorem margin_pos (b : ℕ) (e : 0 < n) : 0 < margin b n :=
  mul_pos (div_pos (by positivity) (mul_pos (by positivity) log_two)) (frac_pos b)

theorem speed (f : Thick b n) (i j : ℕ) (h : i ≤ b) (l : 0 < j) :
    pace n i j ≤ 1 := by
  have s := f.pos
  have p : (1:ℝ) ≤ j := by exact_mod_cast l
  have t := log_le_sub_one_of_pos (show (0:ℝ) < 2⁻¹ by norm_num)
  rw [log_inv] at t
  have u : (1:ℝ) ≤ 128*log 2 := by linarith
  rw [pace,div_le_one (mul_pos (by positivity) log_two)]
  have b₀ : (i:ℝ) ≤ n := by exact_mod_cast h.trans f.pad
  exact (div_le_self (Nat.cast_nonneg i) p).trans (b₀.trans
    (by linarith only [le_mul_of_one_le_right (Nat.cast_nonneg n) u]))

theorem slow (i j : ℕ) (h : 0 < i) (l : 0 < j) (q : j ≤ b) (n : ℕ) :
    1/((b:ℝ)+1)/(128*n*log 2) ≤ pace n i j := by
  apply div_le_div_of_nonneg_right _ (mul_nonneg (by positivity) log_two.le)
  unfold slope
  apply (div_le_div_of_nonneg_right (show (1:ℝ) ≤ i by exact_mod_cast h)
    (by positivity : 0 ≤ (b:ℝ)+1)).trans
  exact div_le_div_of_nonneg_left (Nat.cast_nonneg _) (Nat.cast_pos.mpr l)
    (by exact_mod_cast q.trans (Nat.le_succ b))

theorem separated (f : Thick b n) (i j : ℕ) (h : 0 < i) (l : 0 < j) (q : j ≤ b)
    (e : 0 < a) (u : 0 < x) (v : x ≤ a-fraction b*a) :
    warp n i j a+margin b n ≤ warp n i j x := by
  have d := log_le_sub_one_of_pos (div_pos u e)
  rw [log_div u.ne' e.ne'] at d
  have t : x/a ≤ 1-fraction b := (div_le_iff₀ e).mpr (by linarith)
  have p := pace_pos (show 0 < slope i j from
    div_pos (Nat.cast_pos.mpr h) (Nat.cast_pos.mpr l)) f.pos
  have m := mul_le_mul_of_nonneg_right (slow i j h l q n) (frac_pos b).le
  have z := mul_le_mul_of_nonneg_left
    (show fraction b ≤ log a-log x by linarith only [d,t]) p.le
  unfold warp margin
  linarith only [m,z]

end
end EpsNets3D.Transversals.Vander
