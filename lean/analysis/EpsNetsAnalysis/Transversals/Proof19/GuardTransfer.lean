module

public import EpsNetsAnalysis.Transversals.Proof19.GuardCost

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Guard
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Hyp
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {d t : ℕ}
  {U : I → Space (d+1)} {p : J → Space (d+1)}
  {f : Sites I J → ℝ × Space d} {E : Exp I}

omit [Fintype I] [Fintype J] in
theorem select_simple : Send.Simple (selection (I:=I) (J:=J)) := by
  rintro ((i|_)|j)
  · exact .inr (.inr ⟨i,selected_bit i⟩)
  · exact .inr (.inl fixed_bit)
  exact .inl (absent_bit j)

omit [Fintype I] [Fintype J] in
theorem copies (h : Image R f) : Send.Copies R (tests f) selection := by
  rintro (i|j)
  · exact .inl ⟨center,h.core _ _ rfl,fixed_bit⟩
  refine .inr ⟨j,orig,?_,selected_bit,fun i b => (h.target _ _).mpr b⟩
  intro x y k
  exact Sum.inl.inj (Sum.inl.inj k)

theorem cost_eq (w : State E t) : push (selection (J:=J)) E Rank.cost = E Rank.cost + 1 := by
  rw [Send.push_cost]
  simp only [Sites,Candidate,Fintype.sum_sum_type,Fintype.sum_unique]
  change (∑ i, E (Send.pull selection (bit (orig (J:=J) i)))) +
    E (Send.pull selection (bit (center (I:=I) (J:=J)))) +
    (∑ j : J, E (Send.pull selection (bit (.inr j)))) = _
  simp only [selected_bit,fixed_bit,absent_bit,w.unit,map_zero,sum_const_zero,add_zero]
  rw [cost_sum,map_sum]

theorem carried [Nonempty I] (b : Solvable R) (h : Image R f) (w : Relax R t true E) :
    opt (tests f) = opt R + 1 ∧
    ∃ G, Relax (tests f) t true G ∧ G Rank.cost = E Rank.cost + 1 :=
  ⟨exact_cost b h, _,Send.lift select_simple (copies h) w,cost_eq w.toState⟩

theorem exact_embed {Y : J → Space d} {B : I → ℝ} {X : I → Space d}
    (h : Function.Injective Y) (z : ∀ i, 0 < B i) (r : ∀ i j, R i j ↔ B i < inner ℝ (X i) (Y j)) :
    ∃ f : Sites I J → ℝ × Space (d+1), Image R f := by
  have g : R = rowspace X B Y := by ext;apply r
  subst R
  obtain ⟨_,p⟩ := prepare (X:=X) h z
  exact image p

end
end EpsNets3D.Transversals.Hard.Guard
