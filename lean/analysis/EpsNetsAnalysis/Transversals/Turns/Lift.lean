module

public import EpsNetsAnalysis.Transversals.Turns.Roots
public import EpsNetsAnalysis.Transversals.Shallow.Half

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


open Shallow

def dimension (b : ℕ) := (b+1)+(b+1)

def vector (b : ℕ) (x y : ℝ) : Fin (dimension b) → ℝ :=
  Fin.append (fun i : Fin (b+1) => x^i.val) (fun i : Fin (b+1) => y^i.val)

def list (b : ℕ) (P Q : ℝ[X]) : Fin (dimension b) → ℝ :=
  Fin.append (fun i : Fin (b+1) => P.coeff i.val) (fun i : Fin (b+1) => Q.coeff i.val)

theorem evaluate (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b) (x y : ℝ) :
    ∑ i,vector b x y i*list b P Q i=P.eval x+Q.eval y := by
  rw [Vander.expansion p,Vander.expansion q]
  unfold dimension vector list
  rw [Fin.sum_univ_add]
  simp only [Fin.append_left,Fin.append_right,mul_comm]

def tests (V Y : I → ℝ) (b : ℕ) : I → Test (dimension b) :=
  fun x => row (vector b (V x) (Y x))

theorem strict [Fintype I] [DecidableEq I]
    (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b)
    (h : ∀ x,x ∈ S ↔ P.eval (V x)+Q.eval (Y x)<0) :
    Strict (tests V Y b) S := by
  apply Trace.strict _ (param 1 0) (fun _ => row_one _)
  refine ⟨param 0 (-list b P Q),false,fun i => ?_⟩
  simp only [row_apply,Pi.neg_apply,mul_neg,sum_neg_distrib,evaluate p q,zero_add,
    Bool.false_eq_true,false_and,or_false,neg_pos]
  exact h i

end
end EpsNets3D.Transversals.Turns
