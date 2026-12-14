module

public import EpsNetsAnalysis.Transversals.Dyadic16.Paths
public import EpsNetsAnalysis.Transversals.Embedding16.Vectors
public import EpsNetsAnalysis.Transversals.Transfer16.Strict

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

abbrev Dir := Fin 8
abbrev Plane := Fin 2 → ℝ
abbrev Word (b : ℕ) := Fin b → Dir

def l : Dir → ℤ := ![29,0,-29,0,20,-21,-20,21]
def r : Dir → ℤ := ![0,29,0,-29,21,20,-21,-20]
def unit (e : Dir) : Plane := ![(l e:ℝ)/29,(r e:ℝ)/29]
def rot (e : Dir) : Plane := ![-(r e:ℝ)/29,(l e:ℝ)/29]

def gram (e f : Dir) : ℤ := (l e*l f + r e*r f)/29

theorem integer_table :
    (∀ e, l e*l e+r e*r e=841) ∧
    (∀ e f, l e*l f+r e*r f=29 * gram e f) ∧
    (∀ e f, e ≠ f → gram e f ≤ 21) ∧
    (∀ e, (l e).natAbs ≤ 29 ∧ (r e).natAbs ≤ 29) := by
  decide +kernel

theorem plane_dot (p q : Plane) : dot p q = p 0*q 0+p 1*q 1 := by
  simp [dot,Fin.sum_univ_two]

theorem gram_value (e f : Dir) : dot (unit e) (unit f) = (gram e f:ℝ)/29 := by
  have h : (l e:ℝ)*l f+(r e:ℝ)*r f=29*gram e f := by exact_mod_cast integer_table.2.1 e f
  simp [plane_dot,unit]
  linarith

theorem gram_self (e : Dir) : dot (unit e) (unit e) = 1 := by
  have h : (l e:ℝ)*l e+(r e:ℝ)*r e=841 := by exact_mod_cast integer_table.1 e
  simp [plane_dot,unit]
  linarith

theorem gram_diff (e f : Dir) (h : e ≠ f) : dot (unit e) (unit f) ≤ 21/29 := by
  rw [gram_value]
  exact div_le_div_of_nonneg_right (by exact_mod_cast integer_table.2.2.1 e f h) (by norm_num)

theorem rot_self (e : Dir) : dot (rot e) (rot e) = 1 := by
  have h : (l e:ℝ)*l e+(r e:ℝ)*r e=841 := by exact_mod_cast integer_table.1 e
  simp [plane_dot,rot]
  linarith

theorem ortho (e : Dir) : dot (rot e) (unit e) = 0 := by
  simp [plane_dot,unit,rot]
  ring

theorem norm_dir (e : Dir) (j : Fin 2) : |unit e j| ≤ 1 ∧ |rot e j| ≤ 1 := by
  obtain ⟨a,c⟩ := integer_table.2.2.2 e
  have h (n : ℤ) (p : n.natAbs ≤ 29) : |(n:ℝ)/29| ≤ 1 := by
    rw [abs_div,abs_of_pos (by norm_num : (0:ℝ)<29),div_le_iff₀ (by norm_num),one_mul,
      ←Int.cast_abs,←Int.natCast_natAbs,Int.cast_natCast]
    exact_mod_cast p
  fin_cases j
  · simpa [unit,rot,neg_div] using And.intro (h _ a) (h _ c)
  simpa [unit,rot] using And.intro (h _ c) (h _ a)

def bent (e : Dir) (x : ℝ) : Plane := (1-x^2/2) • unit e + x • rot e

theorem reading (e : Dir) (x : ℝ) : dot (rot e) (bent e x) = x := by
  simp [bent,dot_add_right,dot_scale_right,ortho,rot_self]

theorem square (e : Dir) (x y : ℝ) :
    dot (bent e x) (bent e y) = 1 - (x-y)^2/2 + x^2*y^2/4 := by
  have h : dot (unit e) (rot e)=0 := by rw [dot_comm,ortho]
  simp [bent,dot_add_left,dot_add_right,dot_scale_left,dot_scale_right,gram_self,rot_self,ortho,h]
  ring

end
end EpsNets3D.Transversals.Oct16
