module

public import Mathlib.Analysis.Convex.SpecificFunctions.Basic
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Blocks
noncomputable section
open scoped Classical
open Finset Real Filter Topology

variable {V W A b t u : ℝ}


def tilt (V b : ℝ) := log (exp 1 + b*V)/V
def cap (A V b : ℝ) := (A*exp 1+2)*(1+b*V)/log (exp 1+b*V)

theorem tilt_pos (v : 0 < V) (z : 0 ≤ b) : 0 < tilt V b :=
  div_pos (log_pos ((one_lt_exp_iff.mpr zero_lt_one).trans_le
    (le_add_of_nonneg_right (mul_nonneg z v.le)))) v

theorem tilt_price (v : 0 < V) (z : 0 ≤ b) (a : 0 ≤ A) :
    -(tilt V b)*cap A V b + ((exp (tilt V b * V)-1)/V)*A ≤ -2/V-2*b := by
  have c : 0 < log (exp 1+b*V) := log_pos ((one_lt_exp_iff.mpr zero_lt_one).trans_le
    (le_add_of_nonneg_right (mul_nonneg z v.le)))
  rw [cap,tilt,div_mul_cancel₀ _ v.ne',exp_log (by positivity)]
  field_simp
  linarith only [a,mul_nonneg (show 0 ≤ (exp 1-1) from sub_nonneg.mpr
    (one_le_exp_iff.mpr zero_le_one)) (show 0 ≤ A*b*V by positivity)]

theorem chord (v : 0 < V) (l : 0 ≤ W) (h : W ≤ V) (t : ℝ) :
    exp (t*W) ≤ 1 + ((exp (t*V)-1)/V)*W := by
  have a := convexOn_exp.2 (Set.mem_univ 0) (Set.mem_univ (t*V))
    (show 0 ≤ 1-W/V from sub_nonneg.mpr ((div_le_one v).mpr h))
    (div_nonneg l v.le) (show 1-W/V+W/V = 1 by ring)
  simp only [smul_eq_mul,mul_zero,zero_add,exp_zero,mul_one] at a
  rw [show W/V*(t*V) = t*W by field_simp] at a
  exact a.trans_eq (by ring)

end
end EpsNets3D.Transversals.Blocks
