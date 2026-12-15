module

public import EpsNetsAnalysis.Transversals.Blocks.Chord
public import Mathlib.Analysis.SpecialFunctions.Log.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Blocks
noncomputable section
open scoped Classical
open Finset Real Filter Topology

variable {V W A b t u : ℝ}


theorem absorbs (C : ℝ) (c : 0 ≤ C) (k : ℕ) :
    ∀ᶠ n : ℕ in atTop, ∀ b V : ℝ, 0 ≤ b → 0 < V → V ≤ C*(1+log n) →
      (n:ℝ)^k * exp (n*b) * exp (-2*n/V-2*n*b) ≤ 1/(n:ℝ)^2 := by
  have l : Tendsto (fun n : ℕ => log (n:ℝ)) atTop atTop :=
    tendsto_log_atTop.comp tendsto_natCast_atTop_atTop
  filter_upwards [eventually_gt_atTop 0,l.eventually (eventually_ge_atTop 1),
    l.eventually (eventually_ge_atTop (6*((k:ℝ)+2)*C))] with n p h m
  intro b V a v z
  have t := pow_div_factorial_le_exp (log n) (show 0 ≤ log n by linarith) 3
  rw [exp_log (by positivity)] at t
  norm_num [Nat.factorial] at t
  have d : ((k:ℝ)+2)*log n ≤ 2*n/V := by
    rw [le_div_iff₀ v]
    have r : 0 ≤ log (n:ℝ) := by linarith
    have f : V ≤ 2*C*log n := by nlinarith
    linarith only [mul_le_mul_of_nonneg_left f (show 0 ≤ ((k:ℝ)+2)*log n by positivity),
      mul_le_mul_of_nonneg_right m (sq_nonneg (log (n:ℝ))),t]
  rw [le_div_iff₀ (by positivity),←Real.log_le_log_iff (by positivity) zero_lt_one,
    log_mul (by positivity) (by positivity),log_pow,log_mul (by positivity) (by positivity),
    log_mul (by positivity) (by positivity),log_pow,log_exp,log_exp,log_one]
  push_cast
  rw [show -2*(n:ℝ)/V = -(2*n/V) by ring]
  linarith [mul_nonneg (Nat.cast_nonneg (α:=ℝ) n) a]

end
end EpsNets3D.Transversals.Blocks
