module

public import EpsNetsAnalysis.Transversals.Curvature.Chord

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Real

def norm2 (x y : ℝ) := x^2 + y^2

def area (x y z w : ℝ) := x*w-y*z

theorem gram (p q x y z w : ℝ) :
    norm2 p q * area x y z w ^ 2 =
    norm2 z w * (p*x+q*y)^2 + norm2 x y * (p*z+q*w)^2 -
      2*(p*x+q*y)*(p*z+q*w)*(x*z+y*w) := by
  unfold norm2 area
  ring

theorem circle_prod {p q x y z w : ℝ} (c : norm2 p q = 1)
    (h : norm2 (p+x) (q+y) = 1) (k : norm2 (p+z) (q+w) = 1) :
    norm2 x y * norm2 z w * norm2 (z-x) (w-y) = 4 * area x y z w ^ 2 := by
  have e : p*x+q*y = -norm2 x y/2 := by unfold norm2 at *; linarith
  have f : p*z+q*w = -norm2 z w/2 := by unfold norm2 at *; linarith
  have b := gram p q x y z w
  rw [e,f,c,one_mul] at b
  rw [b]
  unfold norm2
  ring

def through (u v p q x y z w : ℝ) :=
  norm2 p q = 1 ∧ norm2 (p+x*u*v^2) (q+y*u^2*v) = 1 ∧
    norm2 (p+z*u*v^2) (q+w*u^2*v) = 1

theorem scale_side {x : ℝ} (h : x ≠ 0) (y u v : ℝ) :
    norm2 (x*u*v^2) (y*u^2*v) = x^2 * (u*v)^2 * line (u^2) (v^2) ((y/x)^2) := by
  unfold norm2 line
  field_simp
  ring

theorem scale_prod {u v p q x y z w : ℝ} (a : u ≠ 0) (b : v ≠ 0)
    (i : x ≠ 0) (j : z ≠ 0) (k : z ≠ x) (c : through u v p q x y z w) :
    prod (u^2) (v^2) ((y/x)^2) ((w/z)^2) (((w-y)/(z-x))^2) =
      4 * area x y z w ^ 2 / (x^2*z^2*(z-x)^2) := by
  have d := circle_prod c.1 c.2.1 c.2.2
  have r := sub_ne_zero.mpr k
  rw [show z*u*v^2-x*u*v^2=(z-x)*u*v^2 by ring,
    show w*u^2*v-y*u^2*v=(w-y)*u^2*v by ring,
    scale_side i, scale_side j,scale_side r,
    show area (x*u*v^2) (y*u^2*v) (z*u*v^2) (w*u^2*v) =
      (u*v)^3*area x y z w by unfold area; ring] at d
  apply (mul_left_cancel₀ (show (u*v)^6 ≠ 0 by positivity))
  rw [←mul_div_assoc,eq_div_iff (by positivity)]
  unfold prod
  linarith only [d]

theorem common {u v p q U V P Q x y z w : ℝ} (a : u ≠ 0) (b : v ≠ 0)
    (a' : U ≠ 0) (b' : V ≠ 0) (i : x ≠ 0) (j : z ≠ 0) (k : z ≠ x)
    (c : through u v p q x y z w) (d : through U V P Q x y z w) :
    prod (u^2) (v^2) ((y/x)^2) ((w/z)^2) (((w-y)/(z-x))^2) =
    prod (U^2) (V^2) ((y/x)^2) ((w/z)^2) (((w-y)/(z-x))^2) :=
  (scale_prod a b i j k c).trans (scale_prod a' b' i j k d).symm

end
end EpsNets3D.Transversals.Curvature
