module

public import EpsNetsAnalysis.Transversals.Saving.Block
public import Mathlib.Analysis.SpecialFunctions.Pow.Asymptotics

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


theorem power_grows : Tendsto Multi.powerFee atTop atTop :=
  (tendsto_rpow_atTop (by norm_num : (0:ℝ) < 1/64)).comp
    (tendsto_log_atTop.comp Switch.large_log)

theorem grows (w : ℝ) : ∀ᶠ N : ℕ in atTop,w ≤ (unit N:ℝ) := by
  filter_upwards [power_grows.eventually (eventually_ge_atTop (w+1))] with N e
  have t : Multi.powerFee N < (unit N:ℝ)+1 := Nat.lt_floor_add_one _
  linarith

theorem unit_bounds (s : 1 ≤ log N) (u : (2:ℝ)^64 ≤ unit N) :
    (unit N:ℝ)^64 ≤ log (log N) ∧ log (log N) ≤ (unit N:ℝ)^65 ∧
    Multi.powerFee N ≤ 2*(unit N:ℝ) := by
  have t := log_nonneg s
  have a : (1:ℝ) ≤ unit N := (one_le_pow₀ (by norm_num : (1:ℝ) ≤ 2)).trans u
  have d : 0 ≤ Multi.powerFee N := rpow_nonneg t _
  have g : (unit N:ℝ) ≤ Multi.powerFee N := Nat.floor_le d
  have r : Multi.powerFee N ≤ 2*(unit N:ℝ) := by
    linarith [show Multi.powerFee N < (unit N:ℝ)+1 from Nat.lt_floor_add_one _]
  have y : (Multi.powerFee N)^64=log (log N) := by
    unfold Multi.powerFee
    rw [←rpow_mul_natCast t]
    norm_num
  refine ⟨by rw [←y];exact pow_le_pow_left₀ (by positivity) g _,?_,r⟩
  rw [←y]
  refine (pow_le_pow_left₀ d r 64).trans ?_
  rw [mul_pow,show 65=64+1 by rfl,pow_succ (unit N:ℝ),mul_comm]
  exact mul_le_mul_of_nonneg_left u (by positivity)

theorem rounded (a : 1 ≤ A) (s : 1 ≤ log N) (t : 0 < z) (g : (block z:ℝ) ≤ log N) :
    A*log N < (height A N z:ℝ) ∧ (height A N z:ℝ) ≤ (A+1)*log N := by
  have v : 0 < A := by linarith
  have u : 0 < log N := by linarith
  have p : (0:ℝ) < block z := Nat.cast_pos.mpr (block_pos t)
  unfold height
  push_cast
  refine ⟨(div_lt_iff₀ p).mp (Nat.lt_floor_add_one _),?_⟩
  have f := (le_div_iff₀ p).mp (Nat.floor_le (by positivity : 0 ≤ A*log N/(block z:ℝ)))
  linarith

theorem sizes (a : 1 ≤ A) :
    ∀ᶠ N : ℕ in atTop,Size (unit N) (height A N (unit N)) ∧
      A*log N < (height A N (unit N):ℝ) ∧
      (height A N (unit N):ℝ) ≤ (A+1)*log N ∧ Multi.powerFee N ≤ 2*(unit N:ℝ) := by
  filter_upwards [grows 1000,grows (2^64),grows (log (A+1)),
    Switch.large_log.eventually (eventually_ge_atTop 1)] with N p u e f
  have s : 0 < log N := by linarith
  have t : (1:ℝ) ≤ unit N := by linarith
  obtain ⟨x,y,v⟩ := unit_bounds f u
  obtain ⟨m,r⟩ := short_block p x s
  obtain ⟨l,b⟩ := rounded a f (Nat.cast_pos.mp (zero_lt_one.trans_le t)) m
  have j := r.trans ((le_mul_of_one_le_left s.le a).trans l.le)
  refine ⟨⟨p,j,?_⟩,l,b,v⟩
  have w := log_le_log (lt_of_lt_of_le s ((le_mul_of_one_le_left s.le a).trans l.le)) b
  rw [log_mul (by linarith) s.ne'] at w
  have h : (unit N:ℝ) ≤ (unit N:ℝ)^65 := le_self_pow₀ t (by decide)
  have q := mul_le_mul_of_nonneg_right p (show 0 ≤ (unit N:ℝ)^65 by positivity)
  rw [show 66=65+1 by rfl,pow_succ]
  linarith only [w,e,h,y,q,zero_le_one.trans t]

end
end EpsNets3D.Transversals.Saving
