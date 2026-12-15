module

public import EpsNetsAnalysis.Transversals.Curvature.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Real

variable {u v x y s t a b l m z : ℝ}

def second (u v x : ℝ) := -(speed u v x ^ 3)
def third (u v x : ℝ) := 3 * slope u v x * u^2 * speed u v x^4
def fourth (u v x : ℝ) :=
  -3*u^2*speed u v x^7 - 12*slope u v x^2*u^4*speed u v x^5

theorem third_diff (h : 0 < rad u v x) :
    HasDerivAt (second u v) (third u v x) x := by
  convert! ((speed_diff h).pow 3).neg using 1
  unfold third
  ring

theorem fourth_diff (h : 0 < rad u v x) :
    HasDerivAt (third u v) (fourth u v x) x := by
  convert! (((slope_diff h).const_mul 3).mul_const (u^2)).mul ((speed_diff h).pow 4) using 1
  simp only [Pi.pow_apply]
  unfold fourth
  ring

theorem derivatives (r : 0 < u) (s : 0 < v) (h : 0 < rad u v x) :
    HasDerivAt (height u v) (slope u v x) x ∧
    HasDerivAt (slope u v) (second u v x) x ∧
    HasDerivAt (second u v) (third u v x) x ∧
    HasDerivAt (third u v) (fourth u v x) x ∧
    speed u v x ^ 2 = u^2 * slope u v x ^ 2 + v^2 :=
  ⟨height_diff r s h,slope_diff h,third_diff h,fourth_diff h,speed_sq h⟩

def jet (A p q : ℝ) := -3*A*q^7 -12*p^2*A^2*q^5

theorem fourth_detect (a b p q : ℝ) (ha : 0 ≤ a) (hb : 0 ≤ b) (hq : 0 ≤ q) :
    3*q^7*|b-a| ≤ |jet b p q - jet a p q| := by
  rw [show jet b p q - jet a p q = (a-b)*(3*q^7+12*p^2*(a+b)*q^5) by
    unfold jet; ring,abs_mul,abs_sub_comm a b,abs_of_nonneg (by positivity :
      0 ≤ 3*q^7+12*p^2*(a+b)*q^5),mul_comm]
  exact mul_le_mul_of_nonneg_left (le_add_of_nonneg_right (by positivity)) (abs_nonneg _)

end
end EpsNets3D.Transversals.Curvature
