module

public import Mathlib.RingTheory.Polynomial.Basic
public import Mathlib.LinearAlgebra.Dimension.Constructions
public import Mathlib.LinearAlgebra.FiniteDimensional.Basic
public import EpsNetsAnalysis.Transversals.Slice.Roots

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}


abbrev Ind (b : ℕ) := Fin (2*b+1)
abbrev Coeff (b : ℕ) := Ind b × Ind b → ℝ

def combo (m : Coeff b) (P Q : ℝ[X]) :=
  ∑ i : Ind b × Ind b,m i • (P^i.1.val*Q^i.2.val)

theorem mono_degree (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b) (i : Ind b × Ind b) :
    (P^i.1.val*Q^i.2.val).natDegree ≤ 4*b^2 := by
  apply natDegree_mul_le.trans
  rw [natDegree_pow,natDegree_pow]
  have a : i.1.val ≤ 2*b := Nat.le_of_lt_succ i.1.isLt
  have c : i.2.val ≤ 2*b := Nat.le_of_lt_succ i.2.isLt
  exact (Nat.add_le_add (Nat.mul_le_mul a p) (Nat.mul_le_mul c q)).trans_eq (by ring)

theorem degree (m : Coeff b) (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b) :
    (combo m P Q).natDegree ≤ 4*b^2 :=
  natDegree_sum_le_of_forall_le _ _ fun i _ =>
    (natDegree_smul_le _ _).trans (mono_degree p q i)

/-- 将两个次数至多 b 的一元多项式代入所有双次数不超过 2b 的单项式。 -/
theorem relation (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b) (h : 0 < b) :
    ∃ m : Coeff b,combo m P Q = 0 ∧ ∃ i,m i ≠ 0 := by
  let n := 4*b^2+1
  let v : (Ind b × Ind b) → degreeLT ℝ n := fun i =>
    ⟨_,mem_degreeLT.mpr (degree_le_natDegree.trans_lt
      (Nat.cast_lt.mpr (show _ < n from Nat.lt_succ_of_le (mono_degree p q i))))⟩
  let e := degreeLTEquiv ℝ n
  have l : ¬LinearIndependent ℝ (fun i => e (v i)) := by
    intro z
    have t := z.fintype_card_le_finrank
    simp [Ind,n] at t
    nlinarith
  obtain ⟨m,u,t⟩ := Fintype.not_linearIndependent_iff.mp l
  have a : ∑ i,m i • v i = 0 := by
    apply e.injective
    rw [map_sum,map_zero]
    simp_rw [map_smul]
    exact u
  refine ⟨m,?_,t⟩
  have d := congrArg (fun y : degreeLT ℝ n => (y : ℝ[X])) a
  simpa only [Submodule.coe_sum,Submodule.coe_smul_of_tower,Submodule.coe_zero,v,combo] using! d

end
end EpsNets3D.Transversals.CurveOrder
