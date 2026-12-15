module

public import EpsNetsAnalysis.Transversals.Saving.Regime

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


theorem Size.overhead (e : Size z L) {s : ℕ} (a : (s:ℝ)+2 ≤ z) :
    Occurrences.overhead s L ≤ (z:ℝ)^90 := by
  have p := e.pos
  unfold Occurrences.overhead Ordered.price
  push_cast
  rw [log_mul (by norm_num) (by positivity),log_pow,
    log_mul (by norm_num) (by positivity)]
  push_cast
  have g := log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 4)
  have f := mul_le_mul_of_nonneg_left
    (show log 2+log ((L:ℝ)+1) ≤ 3*(z:ℝ)^66 by linarith only [e.log_two,e.add_log])
    (show 0 ≤ (s:ℝ)+2 by positivity)
  have q := mul_le_mul_of_nonneg_right a (show 0 ≤ (z:ℝ)^66 by positivity)
  have u : (z:ℝ)*(z:ℝ)^66=(z:ℝ)^67 := (pow_succ' _ 66).symm
  rw [u] at q
  linarith only [g,q,f,e.large 67,e.push (show 67 < 90 by decide)]

theorem Size.slack (e : Size z L) {s : ℕ} (a : (s:ℝ)+2 ≤ z) :
    ShortWindows.slack s L L ≤ (z:ℝ)^100 := by
  unfold ShortWindows.slack
  linarith only [e.overhead a,e.low,e.large 90,e.cmp (show 66 ≤ 90 by decide),
    e.push (show 90 < 100 by decide)]

theorem Size.border (e : Size z L) {m : ℕ} (a : (m:ℝ) ≤ z) :
    Drops.allowance m L (exp (-((z:ℝ)^400))) ≤ exp ((z:ℝ)^401) := by
  have j := e.nz
  have p := e.pos
  unfold Drops.allowance
  rw [exp_neg,div_inv_eq_mul]
  have u := exp_pos ((z:ℝ)^400)
  have f : 1 ≤ L*exp ((z:ℝ)^400) :=
    one_le_mul_of_one_le_of_one_le e.first (one_le_exp (by positivity))
  refine (mul_le_mul a (show 1+L*exp ((z:ℝ)^400) ≤ 2*(L*exp ((z:ℝ)^400))
    by linarith only [f]) (by positivity) j.le).trans ?_
  rw [←log_le_iff_le_exp (by positivity),log_mul j.ne' (by positivity),
    log_mul (by norm_num) (by positivity),log_mul p.ne' u.ne',log_exp]
  linarith only [e.low,e.log_two,e.spare,e.cmp (show 66 ≤ 400 by decide),
    e.push (show 400 < 401 by decide),e.large 400]

theorem layers (q : 0 < z) (L : ℕ) : L < z*steps z L := by
  unfold steps
  rw [mul_add,mul_one]
  have := Nat.div_add_mod L z
  have := Nat.mod_lt L q
  omega

theorem step_log (q : 0 < z) (L : ℕ) :
    log ((2:ℝ)^steps z L) ≤ L/(z:ℝ)+1 := by
  rw [log_pow]
  have v := log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 2)
  apply le_trans (mul_le_of_le_one_right (Nat.cast_nonneg _) (by linarith only [v]))
  unfold steps
  push_cast
  exact add_le_add_left ((le_div_iff₀ (Nat.cast_pos.mpr q : (0:ℝ) < z)).mpr
    (by exact_mod_cast Nat.div_mul_le_self L z)) 1

end
end EpsNets3D.Transversals.Saving
