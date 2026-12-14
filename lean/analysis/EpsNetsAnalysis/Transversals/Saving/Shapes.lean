module

public import EpsNetsAnalysis.Transversals.Saving.Bill

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Polynomial Precision Real Filter
variable {I J : Type} {b N : ℕ} {U : Finset I} {V Y : I → ℝ}
  {w c : ℝ} {P : ℝ[X]}


theorem shifted (p : P.natDegree ≤ b) (a : ℝ) :
    ((P-C a)^2).natDegree ≤ 2*b :=
  natDegree_pow_le.trans (Nat.mul_le_mul_left 2
    ((natDegree_sub_le ..).trans (max_le p (by simp))))

theorem square_deg (h : 1 ≤ b) (a : ℝ) :
    (((X:ℝ[X])-C a)^2).natDegree ≤ 2*b :=
  shifted (by simpa using h) a

theorem oval (h : 2 ≤ b) : Turns.Represents Oval.test Prod.fst Prod.snd b := by
  intro E
  have f : ∀ a r : ℝ,(C (r⁻¹^2)*(X-C a)^2).natDegree ≤ b :=
    fun a r => (natDegree_C_mul_le ..).trans ((square_deg (b:=1) le_rfl a).trans h)
  refine ⟨C (E.h⁻¹^2)*(X-C E.a)^2,C (E.v⁻¹^2)*(X-C E.b)^2-C 1,f _ _,
    (natDegree_sub_le ..).trans (max_le (f _ _) (by simp)),?_⟩
  intro x
  simp only [Oval.test,eval_mul,eval_C,eval_pow,eval_sub,eval_X,div_eq_mul_inv]
  constructor <;> intro q <;> linarith only [q]

theorem ellipse (h : 2 ≤ b) :
    Turns.Represents (ContinuousAxisEllipse2.contains (F:=ℝ)) Prod.fst Prod.snd b := by
  intro E
  have f : ∀ a r : ℝ,(C r*(X-C a)^2).natDegree ≤ b :=
    fun a r => (natDegree_C_mul_le ..).trans ((square_deg (b:=1) le_rfl a).trans h)
  refine ⟨C E.al*(X-C E.cx)^2,C E.bt*(X-C E.cy)^2-C E.rSq,f _ _,
    (natDegree_sub_le ..).trans (max_le (f _ _) (by simp)),?_⟩
  intro x
  simp only [ContinuousAxisEllipse2.contains,eval_mul,eval_C,eval_pow,eval_sub,eval_X]
  constructor <;> intro q <;> linarith only [q]

def projected (P : ℝ[X]) (Q : ContinuousBall3 ℝ) (x : ℝ × ℝ × ℝ) :=
  Q.contains (x.1,x.2.1,P.eval x.2.1)

theorem cylinder (h : 1 ≤ b) (p : P.natDegree ≤ b) :
    Turns.Represents (projected P) Prod.fst (fun x => x.2.1) (2*b) := by
  intro E
  refine ⟨(X-C E.cx)^2,(X-C E.cy)^2+(P-C E.cz)^2-C E.rSq,square_deg h _,
    (natDegree_sub_le ..).trans (max_le ((natDegree_add_le ..).trans
      (max_le (square_deg h _) (shifted p _))) (by simp)),?_⟩
  intro x
  simp only [projected,ContinuousBall3.contains,eval_C,eval_pow,eval_sub,eval_add,eval_X]
  constructor <;> intro q <;> linarith only [q]

end
end EpsNets3D.Transversals.Saving
