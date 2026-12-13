module

public import EpsNetsAnalysis.Transversals.Clones.Table
public import EpsNetsAnalysis.Transversals.Navigation.Euclid
public import Mathlib.Tactic.FinCases

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

def P (x : ℝ) := x^2+(x⁻¹)^2
def U (x : ℝ) : Space 2 := !₂[x/P x,x⁻¹/P x]
def T (x : ℝ) : Space 2 := !₂[x⁻¹/4,x/4]

theorem P_pos (h : 0 < x) : 0 < P x := by unfold P;positivity

theorem U_norm (h : 0 < x) : ‖U x‖^2 = 1/P x := by
  rw [EuclideanSpace.real_norm_sq_eq,Fin.sum_univ_two]
  change (x/P x)^2+(x⁻¹/P x)^2 = 1/P x
  have z := P_pos h
  rw [div_pow,div_pow,←add_div]
  change P x/P x^2 = 1/P x
  field_simp

theorem T_norm (x : ℝ) : ‖T x‖^2 = P x/16 := by
  rw [EuclideanSpace.real_norm_sq_eq,Fin.sum_univ_two]
  change (x⁻¹/4)^2+(x/4)^2 = P x/16
  rw [P]
  ring

theorem pairing (a : 0 < x) (b : 0 < y) :
    (2*inner ℝ (U x) (T y)-‖U x‖^2)*(2*x*y*P x) = (x-y)^2 := by
  have h := P_pos a
  rw [PiLp.inner_apply,Fin.sum_univ_two,U_norm a,Real.inner_apply,Real.inner_apply]
  change (2*(x/P x*(y⁻¹/4)+x⁻¹/P x*(y/4))-1/P x)*(2*x*y*P x) = (x-y)^2
  field_simp
  <;> ring

theorem forward (a : 0 < x) (b : 0 < y) : edge (U x) (T y) ↔ x ≠ y := by
  have z := P_pos a
  rw [edge,gt_iff_lt,←sub_pos,←mul_pos_iff_of_pos_right (show 0 < 2*x*y*P x by positivity),
    pairing a b,sq_pos_iff,sub_ne_zero]

theorem reverse (a : 0 < x) (e : 4 < P x) : 2*inner ℝ (T x) (U x) < ‖T x‖^2 := by
  have q := pairing a a
  have t := P_pos a
  rw [sub_self,zero_pow (by decide : 2 ≠ 0)] at q
  have j := (mul_eq_zero.mp q).resolve_right (by positivity)
  rw [real_inner_comm,T_norm]
  rw [U_norm a] at j
  apply lt_of_eq_of_lt (sub_eq_zero.mp j)
  rw [div_lt_div_iff₀ t (by norm_num)]
  nlinarith

end
end EpsNets3D.Transversals.Clone
