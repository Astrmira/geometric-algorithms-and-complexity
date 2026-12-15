module

public import EpsNetsAnalysis.Transversals.Progress.Repair
public import EpsNetsAnalysis.Transversals.Probability.Law
public import EpsNetsAnalysis.Transversals.Remaining.RecordSequence

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

def met (R : I → J → Prop) (S : Finset I) (j : J) := ∃ i ∈ S, R i j
def targets (R : I → J → Prop) (S : Finset I) (i : I) (j : {j // met R S j}) := R i j.val
def visited (R : I → J → Prop) (S : Finset I) := opt (targets R S)
def fresh (R : I → J → Prop) (S : Finset I) (i : I) : ℝ :=
  if i ∈ useful R S then 1 else 0

omit [Fintype I] in
theorem not_met {S : Finset I} {j : J} : ¬ met R S j ↔ missed R S j := by
  simp [met,missed]

omit [Fintype I] in
theorem hits_targets (S : Finset I) : Cover (targets R S) S := fun j => j.2

theorem attained (R : I → J → Prop) (S : Finset I) :
    ∃ A : Finset I, A.card = visited R S ∧ (∀ j, met R S j → met R A j) ∧ useful R A ⊆ useful R S := by
  have q : Solvable (targets R S) := fun j => by
    obtain ⟨i,_,v⟩ := j.2;exact ⟨i,v⟩
  obtain ⟨A,b,a⟩ := q.attains
  have f (j : J) (u : met R S j) : met R A j := b ⟨j,u⟩
  refine ⟨A,a,f,?_⟩
  intro i h
  obtain ⟨j,o,u⟩ := (mem_filter.mp h).2
  exact mem_filter.mpr ⟨mem_univ _,j,not_met.mp (mt (f j) (not_met.mpr o)),u⟩

theorem visit_step (R : I → J → Prop) (S : Finset I) (i : I) :
    (visited R (insert i S):ℝ) ≤ visited R S + fresh R S i := by
  obtain ⟨A,a,h,_⟩ := attained R S
  unfold fresh
  split
  · have b : Cover (targets R (insert i S)) (insert i A) := by
      intro j
      obtain ⟨v,z,w⟩ := j.2
      rcases mem_insert.mp z with rfl|e
      · exact ⟨_,mem_insert_self ..,w⟩
      obtain ⟨y,t,q⟩ := h j.val ⟨v,e,w⟩
      exact ⟨y,mem_insert_of_mem t,q⟩
    have u := b.opt_le.trans (card_insert_le ..)
    rw [a] at u
    exact_mod_cast u
  · next s =>
    have b : Cover (targets R (insert i S)) A := by
      intro j
      apply h j.val
      by_contra n
      obtain ⟨v,z,w⟩ := j.2
      rcases mem_insert.mp z with e|e
      · subst v
        exact s (mem_filter.mpr ⟨mem_univ _,j.val,not_met.mp n,w⟩)
      exact n ⟨v,e,w⟩
    rw [add_zero]
    exact_mod_cast (b.opt_le.trans_eq a)

theorem fresh_avg (R : I → J → Prop) (p : Law I) (S : Finset I) :
    p.avg (fresh R S) = mass R p.mass S := by
  simp [Law.avg,fresh,mass]

end
end EpsNets3D.Transversals.Records
