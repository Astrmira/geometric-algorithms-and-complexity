module

public import EpsNetsAnalysis.Transversals.Ordered.Cover

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J α β γ : Type} [DecidableEq I] [LinearOrder α] [LinearOrder β] [LinearOrder γ]
  {n l p : ℕ} {f : I → α} {g : I → β} {h : I → γ} {A B : Finset J} {X S T U : Finset I}
  {F G : J → Finset I}


/-- 三个坐标各自的门槛可以开闭不同，且允许同值。 -/
def Box (f : I → α) (g : I → β) (h : I → γ) (X S : Finset I) :=
  S ⊆ X ∧ ∀ x ∈ X, (∃ a ∈ S,f x ≤ f a) → (∃ b ∈ S,g x ≤ g b) →
    (∃ c ∈ S,h x ≤ h c) → x ∈ S

def Along (f : I → α) (S T : Finset I) := ∀ x ∈ S,∃ y ∈ T,f x ≤ f y

def Deep (f : I → α) (S : Finset I) (l : ℕ) (x : I) :=
  l ≤ (S.filter fun y => f y ≤ f x).card

omit [DecidableEq I] in
theorem total (f : I → α) (S T : Finset I) : Along f S T ∨ Along f T S := by
  by_cases b : Along f S T
  · exact .inl b
  unfold Along at b
  push Not at b
  obtain ⟨x,u,m⟩ := b
  exact .inr (fun y v => ⟨x,u,(m y v).le⟩)

omit [DecidableEq I] in
theorem few (l : ℕ) (f : I → α) (S : Finset I) :
    (S.filter fun x => ¬Deep f S l x).card ≤ l := by
  let U := S.filter fun x => ¬Deep f S l x
  rcases U.eq_empty_or_nonempty with e|u
  · change U.card ≤ l
    simp [e]
  obtain ⟨x,m,r⟩ := exists_max_image U f u
  have sub : U ⊆ S.filter fun y => f y ≤ f x := fun y v =>
    mem_filter.mpr ⟨(mem_filter.mp v).1,r y v⟩
  exact (card_le_card sub).trans (not_le.mp (mem_filter.mp m).2).le

def core (f : I → α) (g : I → β) (h : I → γ) (S : Finset I) (l : ℕ) :=
  S.filter fun x => Deep f S l x ∧ Deep g S l x ∧ Deep h S l x

theorem many (f : I → α) (g : I → β) (h : I → γ) (b : 4*l ≤ S.card) :
    l ≤ (core f g h S l).card := by
  let U := core f g h S l
  let P := S.filter fun x => ¬Deep f S l x
  let Q := S.filter fun x => ¬Deep g S l x
  let R := S.filter fun x => ¬Deep h S l x
  have t : S ⊆ U ∪ (P ∪ (Q ∪ R)) := by
    intro x m
    simp only [U,core,P,Q,R,mem_union,mem_filter,m,true_and]
    tauto
  have e := (card_le_card t).trans ((card_union_le ..).trans (Nat.add_le_add le_rfl
    ((card_union_le ..).trans (Nat.add_le_add le_rfl (card_union_le ..)))))
  have p : P.card ≤ l := few ..
  have q : Q.card ≤ l := few ..
  have r : R.card ≤ l := few ..
  change l ≤ U.card
  omega

omit [DecidableEq I] in
theorem Box.initial [Fintype I] (b : Box f g h X S) (a : Start f S T) :
    Box (rank f) g h X T := by
  refine ⟨a.sub.trans b.1,?_⟩
  rintro x m ⟨i,u,t⟩ ⟨j,v,l⟩ ⟨k,w,r⟩
  exact a.init x (b.2 x m ⟨i,a.sub u,rank_le t⟩ ⟨j,a.sub v,l⟩ ⟨k,a.sub w,r⟩) i u t

end
end EpsNets3D.Transversals.Octant
