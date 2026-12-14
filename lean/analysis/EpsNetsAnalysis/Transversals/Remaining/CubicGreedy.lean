module

public import EpsNetsAnalysis.Transversals.Remaining.CubicCut

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {V E : Type} [Fintype V] [Fintype E] (G : Cubic V E)

def chosenEnd (x : V → Bool) (e : E) :=
  if x (G.left e) then G.left e else G.right e

def boundary (x : V → Bool) := univ.filter fun e => x (G.left e) ≠ x (G.right e)
def uncovered (x : V → Bool) := univ.filter fun v => x v = true

theorem ends_count (x : V → Bool) : (boundary G x).card = crossing G x := by
  rw [boundary,card_filter,crossing]
  refine sum_congr rfl fun e _ => ?_
  cases x (G.left e) <;> cases x (G.right e) <;> decide

theorem uncovered_count (x : V → Bool) : (uncovered x).card = size x := by
  rw [uncovered,card_filter,size]
  refine sum_congr rfl fun i _ => ?_
  cases x i <;> decide

theorem enough (l : ∀ e, G.left e ≠ G.right e) (x : V → Bool) (s : Safe G x)
    (opt : ∀ y, Safe G y → omitSize y ≤ omitSize x) :
    uncovered x ⊆ (boundary G x).image (chosenEnd G x) := by
  intro v h
  have t := (mem_filter.mp h).2
  by_contra fail
  let y := Function.update x v false
  have a : Safe G y := by
    intro e
    have n := l e
    have u : x (G.left e) = true ∨ x (G.right e) = true := s e
    by_cases a : G.left e=v
    · have c : G.right e ≠ v := fun d => n (a.trans d.symm)
      refine .inr ?_
      rw [show y (G.right e) = x (G.right e) from Function.update_of_ne c _ _]
      by_contra w
      exact fail (mem_image.mpr ⟨e,mem_filter.mpr ⟨mem_univ _,by rw [a,t];exact Ne.symm w⟩,
        by simp [chosenEnd,a,t]⟩)
    by_cases b : G.right e=v
    · refine .inl ?_
      rw [show y (G.left e) = x (G.left e) from Function.update_of_ne a _ _]
      by_contra w
      exact fail (mem_image.mpr ⟨e,mem_filter.mpr ⟨mem_univ _,by rw [b,t];exact w⟩,
        by simp [chosenEnd,b,w]⟩)
    simpa [y,Function.update_of_ne a,Function.update_of_ne b] using u
  have m : uncovered y ⊂ uncovered x := by
    refine ⟨?_,fun z => ?_⟩
    · intro i k
      have b := (mem_filter.mp k).2
      by_cases e : i=v
      · exact e ▸ h
      simp [uncovered,y,Function.update_of_ne e] at k
      simpa [uncovered] using k
    have b := z h
    simp [uncovered,y] at b
  have d := card_lt_card m
  rw [uncovered_count,uncovered_count] at d
  have o := opt y a
  have i := omit_comp y
  have j := omit_comp x
  omega

theorem greedy (l : ∀ e, G.left e ≠ G.right e) :
    ∃ x, Safe G x ∧ Fintype.card V ≤ 4*omitSize x := by
  have m : (univ.filter (Safe G)).Nonempty :=
    ⟨fun _ => true,mem_filter.mpr ⟨mem_univ _, fun _ => .inl rfl⟩⟩
  obtain ⟨x,u,h⟩ := exists_max_image _ omitSize m
  have s := (mem_filter.mp u).2
  have a := enough G l x s (fun y q => h y (mem_filter.mpr ⟨mem_univ _,q⟩))
  have q := (card_le_card a).trans card_image_le
  rw [ends_count,uncovered_count] at q
  exact ⟨x,s,by have := safe_credit s;have := omit_comp x;omega⟩

end
end EpsNets3D.Transversals.LongGap
