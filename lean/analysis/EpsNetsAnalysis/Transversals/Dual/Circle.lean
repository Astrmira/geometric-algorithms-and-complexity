module

public import EpsNetsAnalysis.TwoB.ChartGrid

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {E F : Ell} {p q r : Pt} {a b c u v w t : ℝ}

theorem arc_lip (pu : |a| ≤ 7/8) (pv : |b| ≤ 7/8)
    (x : u^2 = 1-a^2) (y : v^2 = 1-b^2) (l : 1/4 < u) (m : 1/4 < v) :
    |u-v| ≤ 4*|a-b| := by
  have e : (u-v)*(u+v) = (b-a)*(a+b) := by linarith
  have g : |a+b| ≤ 2 := (abs_add_le a b).trans (by linarith)
  have k : |u-v| *(1/2) ≤ |a-b| *2 := by
    apply (mul_le_mul_of_nonneg_left (by linarith : 1/2 ≤ u+v) (abs_nonneg (u-v))).trans
    rw [←abs_of_pos (by linarith : 0 < u+v),←abs_mul,e,abs_mul,abs_sub_comm b a]
    exact mul_le_mul_of_nonneg_left g (abs_nonneg _)
  linarith

def blend1 (t a b : ℝ) := (1-t)*a+t*b
def bump (t a b : ℝ) := t*(1-t)*(a-b)^2

theorem gap_circle (e : c = blend1 t a b) (l : 0 ≤ t) (m : t ≤ 1)
    (u1 : u^2 = 1-a^2) (v1 : v^2 = 1-b^2) (w1 : w^2 = 1-c^2)
    (u0 : 1/4 < u) (v0 : 1/4 < v) (w0 : 1/4 < w)
    (ha : |a| ≤ 7/8) (hb : |b| ≤ 7/8) :
    bump t a b ≤ 2*(w-blend1 t u v) ∧ w-blend1 t u v ≤ 34*bump t a b := by
  have eq : (w-blend1 t u v)*(w+blend1 t u v) = bump t a b+bump t u v := by
    rw [show (w-blend1 t u v)*(w+blend1 t u v) = w^2-(blend1 t u v)^2 by ring,w1,e]
    unfold blend1 bump
    linarith only [congrArg ((1-t)*·) u1,congrArg (t*·) v1]
  have p : 1/2 ≤ w+blend1 t u v := by
    unfold blend1
    linarith only [w0,mul_le_mul_of_nonneg_left u0.le (sub_nonneg.mpr m),mul_le_mul_of_nonneg_left v0.le l]
  have h : w+blend1 t u v ≤ 2 := by
    have x : u ≤ 1 := by nlinarith
    have y : v ≤ 1 := by nlinarith
    have z : w ≤ 1 := by nlinarith
    unfold blend1
    linarith only [z,mul_le_mul_of_nonneg_left x (sub_nonneg.mpr m),mul_le_mul_of_nonneg_left y l]
  have d := mul_nonneg l (sub_nonneg.mpr m)
  have f : 0 ≤ bump t a b := mul_nonneg d (sq_nonneg _)
  have g : 0 ≤ bump t u v := mul_nonneg d (sq_nonneg _)
  have k : 0 ≤ w-blend1 t u v := nonneg_of_mul_nonneg_left (by rw [eq]; linarith) (by linarith)
  have r := pow_le_pow_left₀ (abs_nonneg _) (arc_lip ha hb u1 v1 u0 v0) 2
  rw [sq_abs,mul_pow,sq_abs] at r
  have s : bump t u v ≤ 16*bump t a b := by
    unfold bump
    linarith only [mul_le_mul_of_nonneg_left r d]
  constructor
  · linarith only [eq,g,mul_le_mul_of_nonneg_left h k]
  linarith only [eq,s,mul_le_mul_of_nonneg_left p k]

end
end EpsNets3D.Transversals.Dual
