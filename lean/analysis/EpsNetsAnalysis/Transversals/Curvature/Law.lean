module

public import Mathlib.Analysis.SpecialFunctions.Sqrt
public import Mathlib.Analysis.SpecialFunctions.ExpDeriv
public import Mathlib.Analysis.Calculus.Deriv.Pow
public import Mathlib.Analysis.Calculus.Deriv.Inv
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Real

variable {u v x y s t a b l m z : ℝ}

def critical (l : ℝ) := 6-2*l^2/3
def loss (l u v : ℝ) := (critical l-v) + (2/3)*(l+|u|)*(l-|u|)
def ratio (s u : ℝ) := exp (-4*s) * (3+u)/(3-u)

theorem deficit (l u v : ℝ) : critical u - v = loss l u v := by
  unfold loss critical
  rw [show (2:ℝ)/3*(l+|u|)*(l-|u|) = (2:ℝ)/3*(l^2-|u|^2) by ring, sq_abs]
  ring

theorem critical_pos (a : 0 ≤ l) (b : l < 3) : 0 < critical l := by
  unfold critical
  nlinarith

theorem ratio_pos (h : |u| < 3) : 0 < ratio s u := by
  obtain ⟨a,b⟩ := abs_lt.mp h
  exact div_pos (mul_pos (exp_pos _) (by linarith)) (by linarith)

theorem loss_bound (h : |u| ≤ l) (p : v ≤ critical l) :
    0 ≤ loss l u v := by
  have g := (abs_nonneg u).trans h
  exact add_nonneg (sub_nonneg.mpr p) (mul_nonneg (by positivity) (sub_nonneg.mpr h))

theorem ratio_diff {f : ℝ → ℝ} (d : HasDerivAt f v s) (h : |f s| < 3) :
    HasDerivAt (fun t => ratio t (f t))
      (-(6 * ratio s (f s) / (9 - f s ^ 2) * (critical (f s)-v))) s := by
  obtain ⟨a,b⟩ := abs_lt.mp h
  have q : 3 - f s ≠ 0 := by linarith
  have r : 3 + f s ≠ 0 := by linarith
  have e := (((hasDerivAt_id' s).const_mul (-4:ℝ)).exp.mul (d.const_add 3)).div
    (d.const_sub 3) q
  convert! e using 1
  simp only [Pi.mul_apply]
  unfold ratio critical
  rw [show 9-f s ^ 2 = (3+f s)*(3-f s) by ring]
  field_simp
  ring

theorem ratio_nonpos {f : ℝ → ℝ} (d : HasDerivAt f v s) (k : l < 3)
    (h : |f s| ≤ l) (p : v ≤ critical l) :
    deriv (fun t => ratio t (f t)) s ≤ 0 := by
  have j := h.trans_lt k
  have a : 0 < 9-f s^2 := by nlinarith [sq_abs (f s),abs_nonneg (f s)]
  rw [(ratio_diff d j).deriv, deficit l]
  exact neg_nonpos.mpr (mul_nonneg
    (div_nonneg (mul_nonneg (by norm_num) (ratio_pos j).le) a.le) (loss_bound h p))

theorem sign_iff {f : ℝ → ℝ} (d : HasDerivAt f v s) (h : |f s| < 3) :
    0 < deriv (fun t => ratio t (f t)) s ↔ critical (f s) < v := by
  have a : 0 < 9-f s^2 := by nlinarith [sq_abs (f s),abs_nonneg (f s)]
  have w : 0 < 6 * ratio s (f s) / (9-f s^2) :=
    div_pos (mul_pos (by norm_num) (ratio_pos h)) a
  rw [(ratio_diff d h).deriv,neg_pos]
  constructor
  · exact fun k => lt_of_not_ge fun j => k.not_ge (mul_nonneg w.le (sub_nonneg.mpr j))
  exact fun k => mul_neg_of_pos_of_neg w (sub_neg.mpr k)

end
end EpsNets3D.Transversals.Curvature
