module

public import EpsNetsAnalysis.Transversals.CurveOrder.Relation

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}


def value (m : Coeff b) (x y : ℝ) :=
  ∑ i : Ind b × Ind b,m i*(x^i.1.val*y^i.2.val)

theorem at_combo (m : Coeff b) (P Q : ℝ[X]) (z : ℝ) :
    (combo m P Q).eval z = value m (P.eval z) (Q.eval z) := by
  simp only [combo,value,eval_finsetSum,smul_eq_C_mul,eval_mul,eval_C,eval_pow]

theorem coefficients (m : Fin n → ℝ) (e : u < v)
    (h : ∀ x ∈ Set.Ioo u v,∑ i : Fin n,m i*x^i.val=0) : m=0 := by
  let f := degreeLTEquiv ℝ n
  let p := f.symm m
  have a : (p : ℝ[X])=0 := by
    apply Polynomial.eq_of_infinite_eval_eq
    apply (Set.Ioo_infinite e).mono
    intro x d
    change eval x (p:ℝ[X])=eval x 0
    rw [eval_eq_sum_degreeLTEquiv p.property,eval_zero]
    have b : degreeLTEquiv ℝ n p=m := f.apply_symm_apply _
    rw [b,h x d]
  exact (f.apply_symm_apply m).symm.trans
    ((degreeLTEquiv_eq_zero_iff_eq_zero p.property).mpr a)

theorem populated {m : Coeff b} (p : ∃ i,m i ≠ 0)
    (e : u < v) (t : x < y) :
    ∃ z ∈ Set.Ioo u v,∃ w ∈ Set.Ioo x y,value m z w ≠ 0 := by
  by_contra! h
  obtain ⟨⟨i,j⟩,a⟩ := p
  have r (z : ℝ) (l : z ∈ Set.Ioo u v) :
      (fun j : Ind b => ∑ i : Ind b,m (i,j)*z^i.val) = 0 := by
    apply coefficients _ t
    intro w k
    have c := h z l w k
    unfold value at c
    rw [Fintype.sum_prod_type,sum_comm] at c
    simpa only [sum_mul,mul_assoc] using c
  have e₀ : (fun i : Ind b => m (i,j)) = 0 := by
    apply coefficients _ e
    intro z g
    exact congrFun (r z g) j
  exact a (congrFun e₀ i)

theorem perturb {m : Coeff b} (p : ∃ i,m i ≠ 0) (e : 0 < u) (P Q : ℝ[X]) :
    ∃ x ∈ Set.Ioo 0 u,∃ y ∈ Set.Ioo 0 u,combo m (P+C x) (Q+C y) ≠ 0 := by
  obtain ⟨v,a,w,c,l⟩ := populated p (lt_add_of_pos_right (P.eval 0) e)
    (lt_add_of_pos_right (Q.eval 0) e)
  refine ⟨v-P.eval 0,⟨sub_pos.mpr a.1,by linarith [a.2]⟩,
    w-Q.eval 0,⟨sub_pos.mpr c.1,by linarith [c.2]⟩,?_⟩
  intro y
  have r := congrArg (eval 0) y
  rw [at_combo,eval_add,eval_add,eval_C,eval_C,add_sub_cancel,add_sub_cancel,eval_zero] at r
  exact l r

end
end EpsNets3D.Transversals.CurveOrder
