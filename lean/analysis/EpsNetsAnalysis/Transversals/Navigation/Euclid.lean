module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {u v : H}

abbrev Space (d : ℕ) := EuclideanSpace ℝ (Fin d)

def edge (u v : H) : Prop := 2*inner ℝ u v > ‖u‖^2

def Eucl (x : I → H) (i j : I) := edge (x i) (x j)

def Valid (x : I → H) := ∀ i, x i ≠ 0

def axis (u : H) := ‖u‖⁻¹ • u
def pole (u : H) := (‖u‖^2)⁻¹ • u

theorem edge_iff : edge u v ↔ dist u v < dist 0 v := by
  rw [dist_eq_norm,dist_zero_left]
  unfold edge
  constructor
  · intro a
    nlinarith [norm_sub_sq_real u v,norm_nonneg v]
  intro a
  nlinarith [norm_sub_sq_real u v,norm_nonneg (u-v)]

theorem edge_self (a : u ≠ 0) : edge u u := by
  rw [edge_iff,dist_self,dist_zero_left]
  exact norm_pos_iff.mpr a

theorem edge_pole (a : u ≠ 0) : edge u v ↔ 1 < 2*inner ℝ (pole u) v := by
  rw [pole,real_inner_smul_left,←mul_assoc,mul_comm 2 _,mul_assoc,←div_eq_inv_mul]
  exact ((lt_div_iff₀ (sq_pos_of_pos (norm_pos_iff.mpr a))).trans
    (by rw [one_mul];exact Iff.rfl)).symm

theorem Valid.solvable (a : Valid x) : Solvable (Eucl x) :=
  fun i => ⟨i,edge_self (a i)⟩

theorem axis_norm (a : u ≠ 0) : ‖axis u‖ = 1 := by
  rw [axis,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity),
    inv_mul_cancel₀ (norm_ne_zero_iff.mpr a)]

theorem axis_test (a : u ≠ 0) (b : v ≠ 0) :
    edge u v ↔ ‖u‖ < 2*inner ℝ (axis u) (axis v)*‖v‖ := by
  have au := norm_pos_iff.mpr a
  have av := norm_pos_iff.mpr b
  unfold edge axis
  rw [real_inner_smul_left,real_inner_smul_right]
  field_simp

theorem axis_far (a : u ≠ 0) (b : v ≠ 0) (g : ‖u‖ ≤ ‖v‖) (n : ¬ edge u v) :
    1 ≤ dist (axis u) (axis v) ∧
      (dist (axis u) (axis v) = 1 → ‖u‖ = ‖v‖) := by
  have e := le_of_not_gt (mt (axis_test a b).mpr n)
  have f : 2*inner ℝ (axis u) (axis v) ≤ 1 := by
    apply le_of_mul_le_mul_right _ (norm_pos_iff.mpr b)
    exact (e.trans g).trans_eq (one_mul _).symm
  rw [dist_eq_norm]
  have p := norm_sub_sq_real (axis u) (axis v)
  rw [axis_norm a,axis_norm b] at p
  constructor
  · nlinarith [norm_nonneg (axis u-axis v)]
  intro h
  have eq : 2*inner ℝ (axis u) (axis v) = 1 := by nlinarith
  rw [eq,one_mul] at e
  exact g.antisymm e

end
end EpsNets3D.Transversals.Nav
