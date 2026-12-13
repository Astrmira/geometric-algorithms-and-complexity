module

public import EpsNetsAnalysis.Transversals.Rank.Fiber
public import Mathlib.LinearAlgebra.Lagrange
public import Mathlib.RingTheory.Polynomial.Pochhammer

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

open Polynomial
variable {A : Finset ℕ} {s : ℕ → ℕ} {P : Polynomial ℝ}

def coeff (A : Finset ℕ) (s : ℕ → ℕ) (l j : ℕ) :=
  ∏ i ∈ A.erase j,((s i:ℝ)-l)/((s i:ℝ)-s j)

theorem interpolate (e : Set.InjOn s A) (h : P.natDegree < A.card) (l : ℕ) :
    P.eval (l:ℝ) = ∑ j ∈ A,coeff A s l j * P.eval (s j:ℝ) := by
  have v : Set.InjOn (fun i => (s i:ℝ)) A :=
    fun _ a _ b g => e a b (by simpa using g)
  have d : P.degree < (A.card:WithBot ℕ) :=
    degree_le_natDegree.trans_lt (by exact_mod_cast h)
  have t := congrArg (eval (l:ℝ)) (Lagrange.eq_interpolate v d)
  rw [Lagrange.interpolate_apply,eval_finsetSum] at t
  refine t.trans (sum_congr rfl fun j _ => ?_)
  rw [eval_mul,eval_C,mul_comm]
  congr 1
  rw [Lagrange.basis,eval_prod]
  refine prod_congr rfl fun i _ => ?_
  rw [Lagrange.basisDivisor,eval_mul,eval_C,eval_sub,eval_X,eval_C,mul_comm,←div_eq_mul_inv]
  exact (neg_div_neg_eq _ _).symm.trans (by rw [neg_sub,neg_sub])

theorem unit_coeff (e : Set.InjOn s A) (h : A.Nonempty) (l : ℕ) :
    ∑ j ∈ A,coeff A s l j = 1 := by
  simpa using (interpolate (P:=1) e (by simpa using card_pos.mpr h) l).symm

def choosePoly (d : ℕ) := C ((d.factorial:ℝ)⁻¹) * descPochhammer ℝ d

theorem choose_deg (d : ℕ) : (choosePoly d).natDegree ≤ d :=
  (natDegree_C_mul_le ..).trans_eq (descPochhammer_natDegree ℝ d)

theorem choose_eval (d n : ℕ) : (choosePoly d).eval (n:ℝ) = ways n d := by
  rw [choosePoly,eval_mul,eval_C,ways,Nat.cast_choose_eq_descPochhammer_div,div_eq_inv_mul]

end
end EpsNets3D.Transversals.Rank
