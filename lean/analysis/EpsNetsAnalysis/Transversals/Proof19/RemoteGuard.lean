module

public import EpsNetsAnalysis.Transversals.Proof19.Copies
public import EpsNetsAnalysis.Transversals.Hyperbolic.Embedding

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Guard
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Hyp
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {d t : ℕ}
  {U : I → Space (d+1)} {p : J → Space (d+1)}

omit [Fintype J] in
/-- 缩小守卫点的半径，同时保证它自己只能由它自己覆盖。 -/
theorem remote (h : Setup R U p) :
    ∃ Q : Candidate I → Space (d+1), Caps (addGuard R) serves Q p ∧
      ∀ i, 2*inner ℝ (Q (.inl i)) (Q (.inr ())) < ‖Q (.inr ())‖^2 + 1 := by
  obtain ⟨s,b⟩ := (Set.finite_range (fun i => ‖U i‖^2)).bddAbove
  let a := max s 1 + 2
  have g : 1 < a := by unfold a;linarith [le_max_right s 1]
  have z : 0 < a := by linarith
  have o (i) : ‖U i‖^2 + 1 < a := by
    have c : ‖U i‖^2 ≤ s := b ⟨i,rfl⟩
    unfold a;linarith [le_max_left s 1]
  let Q : Candidate I → Space (d+1) := Sum.elim U (fun _ => Hyp.guard d a)
  have l (i) : U i ≠ Hyp.guard d a := by
    intro e
    have j := o i
    rw [e,guard_norm z] at j
    nlinarith
  have u (i) : 1 < ‖Q i‖ := by
    rcases i with i|i
    · exact h.large _
    exact g.trans_eq (guard_norm z).symm
  refine ⟨Q,⟨?_,u,h.unique,h.unit,?_,?_,?_⟩,?_⟩
  · rintro (i|i) (j|j) e
    · exact congrArg Sum.inl (h.inject e)
    · exact False.elim (l _ e)
    · exact False.elim (l _ e.symm)
    simp
  · rintro (i|i) j e
    · exact h.yes _ _ e
    exact False.elim e
  · rintro (i|i) j e
    · exact h.no _ _ e
    change inner ℝ (Hyp.guard d a) (p j) < 1
    rw [guard_dot]
    exact (mul_neg_of_neg_of_pos (neg_neg_of_pos z) (h.above j)).trans zero_lt_one
  · intro i j e
    change i = .inr () at e
    subst i
    rcases j with j|j
    · change ‖U j‖^2+1 < 2*inner ℝ (Hyp.guard d a) (U j)
      rw [guard_dot]
      nlinarith [h.below j,o j]
    change ‖Hyp.guard d a‖^2+1 < 2*inner ℝ (Hyp.guard d a) (Hyp.guard d a)
    rw [real_inner_self_eq_norm_sq,guard_norm z]
    nlinarith
  intro i
  change 2*inner ℝ (U i) (Hyp.guard d a) < ‖Hyp.guard d a‖^2+1
  rw [guard_norm z]
  have q := real_inner_le_norm (U i) (Hyp.guard d a)
  rw [guard_norm z] at q
  nlinarith [mul_lt_mul_of_pos_right (o i) z,sq_nonneg (‖U i‖-1)]

end
end EpsNets3D.Transversals.Hard.Guard
