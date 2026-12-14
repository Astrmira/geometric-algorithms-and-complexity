module

public import EpsNetsAnalysis.Transversals.Radicals.Determinant
public import EpsNetsAnalysis.Transversals.WordPlane.Cloud
public import Mathlib.Tactic.LinearCombination

@[expose] public section

namespace EpsNets3D.Transversals.LiftFive
noncomputable section
open scoped Classical
open Finset

open WordPlane Matrix
variable {I J : Type} {K : Subfield ℝ} {X Y : I → ℝ} {t δ : ℝ} {k : ℕ}


theorem three {x y z u v w a b c : ℝ}
    (n : (x-y)*(u-w)-(x-z)*(u-v) ≠ 0)
    (p : a+x*b+u*c=0) (q : a+y*b+v*c=0) (r : a+z*b+w*c=0) :
    a=0 ∧ b=0 ∧ c=0 := by
  have l : ((x-y)*(u-w)-(x-z)*(u-v))*c = 0 := by
    linear_combination (y * (-1) + z) * p + (x-z)*q - (x-y)*r
  have s := (mul_eq_zero.mp l).resolve_left n
  have m : ((x-y)*(u-w)-(x-z)*(u-v))*b = 0 := by
    linear_combination (v-w)*p - (u-w)*q + (u-v)*r
  have d := (mul_eq_zero.mp m).resolve_left n
  exact ⟨by simpa [s,d] using p,d,s⟩

theorem parabola {x y z a b c : ℝ} (n : Apart x y z)
    (p : a+x*b+x^2*c=0) (q : a+y*b+y^2*c=0) (r : a+z*b+z^2*c=0) :
    a=0 ∧ b=0 ∧ c=0 := by
  refine three ?_ p q r
  rw [show (x-y)*(x^2-z^2)-(x-z)*(x^2-y^2)=(x-y)*(x-z)*(z-y) by ring]
  exact mul_ne_zero (mul_ne_zero (sub_ne_zero.mpr n.1) (sub_ne_zero.mpr n.2.1))
    (sub_ne_zero.mpr n.2.2.symm)

abbrev V := Fin 6 → ℝ

def base (x y : ℝ) : V := ![1,x,x^2,y,x*y,y^2]

def slope (t x y : ℝ) : V := ![0,0,0,t,t*x,2*t*y]

theorem base_dot (x y : ℝ) (v : V) :
    base x y ⬝ᵥ v = v 0+x*v 1+x^2*v 2+y*v 3+x*y*v 4+y^2*v 5 := by
  simp [base,dotProduct,Fin.sum_univ_succ]
  ring

theorem slope_dot (x y t : ℝ) (v : V) :
    slope t x y ⬝ᵥ v = t*(v 3+x*v 4+y*(2*v 5)) := by
  simp [slope,dotProduct,Fin.sum_univ_succ]
  ring

def flipRow (i : Fin 6) := decide (i.val < 3)

def splitRows (X Y : Fin 6 → ℝ) (t : ℝ) : Matrix (Fin 6) (Fin 6) ℝ :=
  Matrix.of fun i => if flipRow i then slope t (X i) (Y i) else base (X i) (Y i)

theorem split_zero {x y : Fin 6 → ℝ} (e : Function.Injective x)
    (w : turn x y 0 1 2 ≠ 0) (p : t ≠ 0) (v : V)
    (g : splitRows x y t *ᵥ v=0) : v=0 := by
  have m (i : Fin 6) (j : flipRow i=true) : v 3+x i*v 4+y i*(2*v 5)=0 := by
    have a := congrFun g i
    simp only [mulVec,splitRows,of_apply,j,ite_true,slope_dot,Pi.zero_apply] at a
    exact (mul_eq_zero.mp a).resolve_left p
  obtain ⟨a,b,c⟩ := three w (m 0 rfl) (m 1 rfl) (m 2 rfl)
  have d := (mul_eq_zero.mp c).resolve_left (by norm_num)
  have q (i : Fin 6) (j : flipRow i=false) : v 0+x i*v 1+x i^2*v 2=0 := by
    have u := congrFun g i
    simpa [mulVec,splitRows,j,base_dot,a,b,d] using u
  obtain ⟨l,f,r⟩ := parabola ⟨e.ne (by decide),e.ne (by decide),e.ne (by decide)⟩
    (q 3 rfl) (q 4 rfl) (q 5 rfl)
  funext i
  fin_cases i <;> assumption

end
end EpsNets3D.Transversals.LiftFive
