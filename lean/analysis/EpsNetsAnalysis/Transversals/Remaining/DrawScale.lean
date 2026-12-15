module

public import EpsNetsAnalysis.Transversals.Remaining.ThinDraw

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

def grain (d : ℕ) : ℝ := 2^16*((d:ℝ)+1)^2
def loadAt (d : ℕ) (a : ℝ) := grain d * a * (1+log a)
def trials (d : ℕ) (a : ℝ) := ⌈loadAt d a⌉₊

variable {d : ℕ} {a : ℝ}

theorem grain_big (d : ℕ) : d+1 ≤ grain d := by
  unfold grain
  nlinarith [Nat.cast_nonneg (α:=ℝ) d]

theorem grain_one (d : ℕ) : 1 ≤ grain d :=
  le_trans (by simp) (grain_big d)

theorem scale_lower (d : ℕ) (p : 1 ≤ a) : d+1 ≤ loadAt d a := by
  apply (grain_big d).trans
  have h : 0 ≤ grain d := zero_le_one.trans (grain_one _)
  exact (le_mul_of_one_le_right h p).trans
    (le_mul_of_one_le_right (mul_nonneg h (zero_le_one.trans p)) (by linarith [log_nonneg p]))

theorem trials_big (d : ℕ) (p : 1 ≤ a) : d < trials d a := by
  have h := (scale_lower d p).trans (Nat.le_ceil _)
  exact_mod_cast h

theorem trials_cap (d : ℕ) (p : 1 ≤ a) : (trials d a:ℝ) ≤ 2*loadAt d a := by
  have h : 1 ≤ loadAt d a := (by simp : (1:ℝ) ≤ d+1).trans (scale_lower d p)
  have v := Nat.ceil_lt_add_one (zero_le_one.trans h)
  unfold trials
  linarith

theorem log_cap (d : ℕ) (p : 1 ≤ a) :
    log (128*trials d a) ≤ 24+2*d+2*log a := by
  have t : 0 < (trials d a:ℝ) := Nat.cast_pos.mpr (lt_of_le_of_lt (Nat.zero_le _) (trials_big d p))
  have q : 0 < a := by linarith
  have nl := log_nonneg p
  have u := log_le_log (by positivity) (mul_le_mul_of_nonneg_left (trials_cap d p)
    (by norm_num : (0:ℝ) ≤ 128))
  apply u.trans
  have h : 128*(2*loadAt d a) = (2:ℝ)^24*((d:ℝ)+1)^2*a*(1+log a) := by
    unfold loadAt grain; ring
  rw [h,log_mul (by positivity) (by positivity),log_mul (by positivity) q.ne',
    log_mul (by norm_num) (by positivity),log_pow,log_pow]
  push_cast
  linarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ)<2),
    log_le_sub_one_of_pos (by positivity : 0<(d:ℝ)+1),
    log_le_sub_one_of_pos (by positivity : 0<1+log a)]

theorem reserve (d : ℕ) (p : 1 ≤ a) :
    (128*(trials d a:ℝ))^d * (4*a^2) ≤ exp ((trials d a:ℝ)/(64*a)) := by
  have t : 0 < (trials d a:ℝ) := Nat.cast_pos.mpr (lt_of_le_of_lt (Nat.zero_le _) (trials_big d p))
  have q : 0 < a := by linarith
  have z := Nat.cast_nonneg (α:=ℝ) d
  have nl := log_nonneg p
  rw [← log_le_log_iff (by positivity) (exp_pos _),log_exp,
    log_mul (by positivity) (by positivity),log_pow,log_mul (by norm_num : (4:ℝ) ≠ 0) (by positivity),log_pow]
  have u := mul_le_mul_of_nonneg_left (log_cap d p) z
  have k : 1024*((d:ℝ)+1)^2*(1+log a) ≤ (trials d a:ℝ)/(64*a) := by
    rw [le_div_iff₀ (by positivity)]
    apply le_trans _ (Nat.le_ceil _)
    unfold loadAt grain; exact le_of_eq (by ring)
  push_cast
  linarith only [u,k,log_le_sub_one_of_pos (by norm_num : (0:ℝ)<4),
    mul_nonneg z nl,mul_nonneg (sq_nonneg (d:ℝ)) nl,z,nl,sq_nonneg (d:ℝ)]

end
end EpsNets3D.Transversals.GridEntropy
