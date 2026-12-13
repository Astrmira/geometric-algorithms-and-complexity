module

public import EpsNetsAnalysis.TwoB.CarrierCone
public import Mathlib.Analysis.Calculus.ContDiff.Deriv
public import Mathlib.Analysis.Calculus.Deriv.Pow

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

variable {x y : ℝ → ℝ} {w : Wt} {t : ℝ}

def gx (w : Wt) (x : ℝ → ℝ) (t : ℝ) := 2*w 0*x t + w 2
def gy (w : Wt) (y : ℝ → ℝ) (t : ℝ) := 2*w 1*y t + w 3

theorem first_form (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) (w : Wt) :
    deriv (form (basis x y) w) =
      fun t => gx w x t * deriv x t + gy w y t * deriv y t := by
  funext t
  have dx := ((contDiff_infty_iff_deriv.mp m).1 t).hasDerivAt
  have dy := ((contDiff_infty_iff_deriv.mp n).1 t).hasDerivAt
  have d := (((((dx.fun_pow 2).const_mul (w 0)).add
    ((dy.fun_pow 2).const_mul (w 1))).add (dx.const_mul (w 2))).add
      (dy.const_mul (w 3))).add_const (w 4)
  rw [show form (basis x y) w = _ from funext (eval_form x y w)]
  refine d.deriv.trans ?_
  unfold gx gy
  norm_num
  ring

theorem second_form (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) (w : Wt) (t : ℝ) :
    deriv (deriv (form (basis x y) w)) t =
      2*(w 0 * deriv x t ^ 2 + w 1 * deriv y t ^ 2) +
        gx w x t * deriv (deriv x) t + gy w y t * deriv (deriv y) t := by
  obtain ⟨dx,m'⟩ := contDiff_infty_iff_deriv.mp m
  obtain ⟨dy,n'⟩ := contDiff_infty_iff_deriv.mp n
  have a := (((dx t).hasDerivAt.const_mul (2*w 0)).add_const (w 2)).mul
    ((contDiff_infty_iff_deriv.mp m').1 t).hasDerivAt
  have b := (((dy t).hasDerivAt.const_mul (2*w 1)).add_const (w 3)).mul
    ((contDiff_infty_iff_deriv.mp n').1 t).hasDerivAt
  rw [first_form m n]
  refine (a.add b).deriv.trans ?_
  unfold gx gy
  ring

def bent (x y : ℝ → ℝ) (t : ℝ) :=
  deriv x t * deriv (deriv y) t - deriv y t * deriv (deriv x) t ≠ 0

theorem flatAt.start (z : flatAt (form (basis x y) w) t) :
    w 0 * x t^2 + w 1 * y t^2 + w 2 * x t + w 3 * y t + w 4 = 0 := by
  simpa only [iteratedDeriv_zero,eval_form] using z 0

theorem flatAt.first (z : flatAt (form (basis x y) w) t)
    (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) :
    gx w x t * deriv x t + gy w y t * deriv y t = 0 := by
  simpa only [iteratedDeriv_one,first_form m n] using z 1

theorem flatAt.second (z : flatAt (form (basis x y) w) t)
    (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) :
    2*(w 0 * deriv x t ^ 2 + w 1 * deriv y t ^ 2) +
      gx w x t * deriv (deriv x) t + gy w y t * deriv (deriv y) t = 0 := by
  have s := z (1+1)
  rw [iteratedDeriv_succ,iteratedDeriv_one,second_form m n] at s
  exact s

end
end EpsNets3D.TwoB.Carrier
