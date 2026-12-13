module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Pad
public import EpsNetsAnalysis.Transversals.Hyperbolic.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {R : I → J → Prop} {U : I → Space (d+1)} {p : J → Space (d+1)}

abbrev Candidate (I : Type) := I ⊕ Unit
def addGuard (R : I → J → Prop) (i : Candidate I) (j : J) := Sum.elim (fun k => R k j) (fun _ => False) i
def serves (i _ : Candidate I) := i=Sum.inr ()
def guard (d : ℕ) (s : ℝ) : Space (d+1) := append (-s) 0

structure Setup (R : I → J → Prop) (U : I → Space (d+1)) (p : J → Space (d+1)) : Prop where
  inject : Function.Injective U
  below : ∀ i,(U i) 0 < -1
  unique : Function.Injective p
  unit : ∀ j,‖p j‖=1
  above : ∀ j,0 < (p j) 0
  yes : ∀ i j,R i j → 1 < inner ℝ (U i) (p j)
  no : ∀ i j,¬R i j → inner ℝ (U i) (p j) < 1

theorem Setup.large (h : Setup R U p) (i : I) : 1 < ‖U i‖ := by
  have a := PiLp.norm_apply_le (U i) (0 : Fin (d+1))
  rw [Real.norm_eq_abs,abs_of_neg (show U i 0 < 0 by linarith [h.below i])] at a
  linarith [h.below i]

theorem guard_dot (v : Space (d+1)) : inner ℝ (guard d s) v = -s*v 0 := by
  rw [inner_sum,Fin.sum_univ_succ]
  simp [guard]

theorem guard_norm (h : 0 < s) : ‖guard d s‖ = s := by
  have t : ‖guard d s‖^2 = s^2 := by rw [←real_inner_self_eq_norm_sq,guard_dot,guard,head];ring
  nlinarith [norm_nonneg (guard d s)]

theorem Setup.complete [Fintype I] (h : Setup R U p) :
    ∃ Q : Candidate I → Space (d+1), Caps (addGuard R) serves Q p := by
  obtain ⟨s,b⟩ := (Set.finite_range (fun i => ‖U i‖^2)).bddAbove
  let a := max s 1 + 1
  have g : 1 < a := by unfold a;linarith [le_max_right s 1]
  have z : 0 < a := by linarith
  have o (i) : ‖U i‖^2 < a := by
    have c : ‖U i‖^2 ≤ s := b ⟨i,rfl⟩
    unfold a
    linarith [le_max_left s 1]
  have l (i) : U i ≠ guard d a := by
    intro e
    have j := o i
    rw [e,guard_norm z] at j
    nlinarith
  let Q : Candidate I → Space (d+1) := Sum.elim U (fun _ => guard d a)
  have u (i) : 1 < ‖Q i‖ := by
    rcases i with i|i
    · exact h.large _
    exact g.trans_eq (guard_norm z).symm
  refine ⟨Q,?_,u,h.unique,h.unit,?_,?_,?_⟩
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
    change inner ℝ (guard d a) (p j) < 1
    rw [guard_dot]
    exact (mul_neg_of_neg_of_pos (neg_neg_of_pos z) (h.above j)).trans zero_lt_one
  intro i j e
  change i = .inr () at e
  subst i
  rcases j with j|j
  · change ‖U j‖^2+1 < 2*inner ℝ (guard d a) (U j)
    rw [guard_dot]
    nlinarith [h.below j,o j]
  change ‖guard d a‖^2+1 < 2*inner ℝ (guard d a) (guard d a)
  rw [real_inner_self_eq_norm_sq,guard_norm z]
  nlinarith

end
end EpsNets3D.Transversals.Hyp
