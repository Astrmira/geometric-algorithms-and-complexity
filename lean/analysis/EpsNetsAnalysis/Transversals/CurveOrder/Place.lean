module

public import EpsNetsAnalysis.Transversals.CurveOrder.Branch

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}

variable {X₀ Y₀ F G : I → ℝ} {A B S U : Finset I} {i j : I}

variable {r t : Branch b} {ε : ℝ}


def placed (r t : Branch b) (x y : ℝ) (P : ℝ[X]) :=
  P ≠ 0 ∧ P.natDegree ≤ 4*b^2 ∧ ∀ u v,
    (r.P+C x).eval u+r.Q.eval v=0 → (t.P+C y).eval u+t.Q.eval v=0 → P.eval u=0

theorem place (r t : Branch b) (h : 0 < b) (e : 0 < ε) :
    ∃ x ∈ Set.Ioo 0 ε,∃ y ∈ Set.Ioo 0 ε,∃ P,placed r t x y P := by
  have p : (-r.Q).natDegree ≤ b := by rw [natDegree_neg];exact r.dq
  have q : (-t.Q).natDegree ≤ b := by rw [natDegree_neg];exact t.dq
  obtain ⟨m,z,a⟩ := relation p q h
  obtain ⟨x,s,y,l,w⟩ := perturb a e r.P t.P
  refine ⟨x,s,y,l,_,w,degree m ?_ ?_,?_⟩
  · exact natDegree_add_le _ _ |>.trans (max_le r.dp (by simp))
  · exact natDegree_add_le _ _ |>.trans (max_le t.dp (by simp))
  intro u v f g
  have d := congrArg (eval v) z
  rw [at_combo,eval_neg,eval_neg,eval_zero] at d
  rw [at_combo,eq_neg_of_add_eq_zero_left f,eq_neg_of_add_eq_zero_left g]
  exact d

end
end EpsNets3D.Transversals.CurveOrder
