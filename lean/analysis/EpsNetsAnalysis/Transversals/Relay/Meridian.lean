module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Tactic.LinearCombination

@[expose] public section

namespace EpsNets3D.Transversals.Relay
noncomputable section
open scoped Classical
open Finset

def cx (x : ℝ) := (1-x^2)/(1+x^2)
def cy (x : ℝ) := 2*x/(1+x^2)

def quad (A D C x : ℝ) := A+D*x+C*x^2

def inner (A D C x : ℝ) := (A-C)/2 * cx x + D/2 * cy x

def radSq (η b A D C : ℝ) :=
    1+b^2+(η*((A-C)/2))^2+(η*(D/2))^2+η*(A+C)

def distSq (η b A D C x r z : ℝ) :=
    (η*z/(1+x^2)-b)^2 +
    ((1-η*r/(1+x^2))*cx x-η*((A-C)/2))^2 +
    ((1-η*r/(1+x^2))*cy x-η*(D/2))^2

theorem unit (x : ℝ) : (cx x)^2+(cy x)^2 = 1 := by
  unfold cx cy
  field_simp
  ring

theorem chord (x y : ℝ) :
    (cx x-cx y)^2+(cy x-cy y)^2 = 4*(x-y)^2/((1+x^2)*(1+y^2)) := by
  unfold cx cy
  field_simp
  ring

theorem stereographic (A D C x : ℝ) :
    (1+x^2)*((A+C)/2+inner A D C x) = quad A D C x := by
  unfold inner cx cy quad
  field_simp
  ring

def err (A D C x r z : ℝ) :=
   (r^2+z^2)/(2*(1+x^2)) + r * inner A D C x

theorem power (η b A D C x r z : ℝ) :
    (1+x^2)*(radSq η b A D C - distSq η b A D C x r z) =
      2*η*(r+b*z+quad A D C x - η*err A D C x r z) := by
  have h := stereographic A D C x
  unfold radSq distSq err
  rw [← h]
  unfold inner
  field_simp
  linear_combination -4*(1+x^2-η*r)^2 * unit x

theorem trace {η b A D C x r z : ℝ} (hp : 0 < η)
    (h : |η * err A D C x r z| < |r+b*z+quad A D C x|) :
    distSq η b A D C x r z < radSq η b A D C ↔ 0 < r+b*z+quad A D C x := by
  rw [← sub_pos, ← mul_pos_iff_of_pos_left (show 0 < 1+x^2 by positivity),
    power,mul_pos_iff_of_pos_left (by positivity : 0 < 2*η)]
  by_cases hz : 0 < r+b*z+quad A D C x
  · rw [abs_of_pos hz] at h
    exact iff_of_true (sub_pos.mpr (lt_of_le_of_lt (le_abs_self _) h)) hz
  · rw [abs_of_nonpos (not_lt.mp hz)] at h
    exact iff_of_false (not_lt.mpr (by linarith [neg_le_abs (η * err A D C x r z)])) hz

end
end EpsNets3D.Transversals.Relay
