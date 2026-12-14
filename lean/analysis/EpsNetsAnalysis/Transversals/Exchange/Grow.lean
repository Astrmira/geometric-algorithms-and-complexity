module

public import EpsNetsAnalysis.Transversals.Exchange.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {C : ℝ} {N : ℕ}

theorem depth_range (l : 1 ≤ C) (a : 1 ≤ t) (w : 65536*C ≤ exp t) (z : log N=(exp t)^8) :
    ∃ d : ℕ,0 < d ∧ 2*t*exp t*(C*t) ≤ d ∧ d*(16*C*t) ≤ log N ∧
      log N ≤ d*(32*C*t) := by
  let x := log N/(16*C*t)
  have tp : 0 < t := by linarith
  have cp : 0 < C := by linarith
  have v : t ≤ exp t := by linarith only [add_one_le_exp t]
  have m : 1 ≤ exp t := a.trans v
  have j : 64*C^2 ≤ (exp t)^4 := by
    linarith only [mul_le_mul w w (by positivity) (by positivity),
      pow_le_pow_right₀ m (by norm_num : 2 ≤ 4),sq_nonneg C]
  have b : 2*t*exp t*(C*t) * (32*C*t) ≤ log N := by
    rw [z]
    linarith only [mul_le_mul (mul_le_mul j (pow_le_pow_left₀ tp.le v 3)
      (by positivity) (by positivity)) le_rfl (exp_pos t).le (by positivity)]
  have k : 2 ≤ 2*t*exp t*(C*t) := by
    have r := one_le_mul_of_one_le_of_one_le a m
    linarith only [one_le_mul_of_one_le_of_one_le r (one_le_mul_of_one_le_of_one_le l a)]
  have d : 2*t*exp t*(C*t) * 2 ≤ x :=
    (le_div_iff₀ (by positivity)).mpr (by linarith only [b])
  have f := Nat.lt_floor_add_one x
  have u : 2*t*exp t*(C*t) ≤ (⌊x⌋₊:ℝ) := by linarith only [f,d,k]
  have r : x ≤ (⌊x⌋₊:ℝ)*2 := by linarith only [u,f,k]
  exact ⟨⌊x⌋₊,by exact_mod_cast (show 0 < (⌊x⌋₊:ℝ) by linarith only [u,k]),u,
    (le_div_iff₀ (by positivity)).mp (Nat.floor_le (by linarith only [d,k] : 0 ≤ x)),
    by linarith only [(div_le_iff₀ (by positivity : (0:ℝ)<16*C*t)).mp r]⟩

theorem cube_size (p : 0 < (N:ℝ)) (g : Scale H t) (l : log H ≤ u)
    (a : d*(16*u) ≤ log N) : (4*H^8)^d ≤ N := by
  have h : (4:ℝ) ≤ H := by exact_mod_cast (show 4 ≤ H from le_trans (by norm_num) g.basic)
  have v : 0 < (H:ℝ) := by linarith
  have r := log_le_log (by norm_num : (0:ℝ)<4) h
  have z : log (4*(H:ℝ)^8) ≤ 16*u := by
    rw [log_mul (by norm_num) (by positivity),log_pow]
    norm_num
    linarith only [r,l,log_nonneg (show 1 ≤ (H:ℝ) by linarith)]
  have e : (4*(H:ℝ)^8)^d ≤ N :=
    (log_le_log_iff (by positivity) p).mp (by
      rw [log_pow]
      exact (mul_le_mul_of_nonneg_left z (by positivity)).trans a)
  exact_mod_cast e

end
end EpsNets3D.Transversals.Exchange
