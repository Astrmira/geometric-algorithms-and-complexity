module

public import EpsNetsAnalysis.Transversals.Proof19.GuardTransfer
public import Mathlib.Algebra.Polynomial.BigOperators
public import Mathlib.Algebra.Polynomial.Eval.Degree

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Curve
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Polynomial
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {k t : ℕ}

def label (i : I) : ℤ := ((Fintype.equivFin I i).val:ℤ)+1

theorem label_pos (i : I) : 0 < label i := by unfold label;omega

theorem label_le (i : I) : label i ≤ Fintype.card I := by
  have := (Fintype.equivFin I i).isLt
  unfold label;omega

theorem label_inj : Function.Injective (label (I:=I)) := by
  intro i j h
  apply (Fintype.equivFin I).injective
  apply Fin.ext
  unfold label at h;omega

def roots (S : Finset I) : Polynomial ℤ :=
  ∏ i ∈ S, (Polynomial.X - Polynomial.C (label i))^2

theorem degree (S : Finset I) : (roots S).natDegree ≤ 2*S.card := by
  refine (natDegree_prod_le S _).trans ?_
  simp only [natDegree_pow,natDegree_X_sub_C,mul_one,sum_const,nsmul_eq_mul]
  exact le_of_eq (mul_comm ..)

theorem vanishes (S : Finset I) {i : I} (h : i ∈ S) : (roots S).eval (label i) = 0 := by
  rw [roots,eval_prod]
  apply prod_eq_zero h
  simp

theorem separated (S : Finset I) {a : ℤ} (h : ∀ i ∈ S, label i ≠ a) :
    1 ≤ (roots S).eval a := by
  rw [roots,eval_prod]
  apply Finset.one_le_prod₀
  intro i b
  simp only [eval_pow,eval_sub,eval_X,eval_C]
  have y := sub_ne_zero.mpr (h i b).symm
  have := sq_pos_of_ne_zero y
  omega

theorem constant (S : Finset I) : 1 ≤ (roots S).coeff 0 := by
  have h := separated S (a:=0) (fun i _ => (label_pos i).ne')
  simpa [coeff_zero_eq_eval_zero] using h

end
end EpsNets3D.Transversals.Hard.Curve
