module

public import EpsNetsAnalysis.Transversals.Octant.Box

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J α β γ : Type} [DecidableEq I] [LinearOrder α] [LinearOrder β] [LinearOrder γ]
  {n l p : ℕ} {f : I → α} {g : I → β} {h : I → γ} {A B : Finset J} {X S T U : Finset I}
  {F G : J → Finset I}


theorem overlap {x : I} (a : Box f g h X S) (b : Box f g h X T)
    (v : x ∈ core f g h S l) (w : x ∈ T)
    (t : (Along f S T ∧ Along g S T) ∨ (Along f S T ∧ Along h S T) ∨
      (Along g S T ∧ Along h S T)) :
    l ≤ (S ∩ T).card := by
  obtain ⟨_,p,q,r⟩ := mem_filter.mp v
  rcases t with ⟨m,n⟩|⟨m,n⟩|⟨m,n⟩
  · apply le_trans r (card_le_card ?_)
    intro y z
    obtain ⟨u,d⟩ := mem_filter.mp z
    exact mem_inter.mpr ⟨u,b.2 y (a.1 u) (m y u) (n y u) ⟨x,w,d⟩⟩
  · apply le_trans q (card_le_card ?_)
    intro y z
    obtain ⟨u,d⟩ := mem_filter.mp z
    exact mem_inter.mpr ⟨u,b.2 y (a.1 u) (m y u) ⟨x,w,d⟩ (n y u)⟩
  apply le_trans p (card_le_card ?_)
  intro y z
  obtain ⟨u,d⟩ := mem_filter.mp z
  exact mem_inter.mpr ⟨u,b.2 y (a.1 u) ⟨x,w,d⟩ (m y u) (n y u)⟩

theorem separate (a : Box f g h X S) (b : Box f g h X T) (m : (S ∩ T).card < l) :
    Disjoint (core f g h S l) (core f g h T l) := by
  refine disjoint_left.mpr ?_
  intro x v w
  have t := total f S T
  have u := total g S T
  have r := total h S T
  have n := fun z => m.not_ge (overlap a b v (mem_filter.mp w).1 z)
  rw [inter_comm] at m
  have y := fun z => m.not_ge (overlap b a w (mem_filter.mp v).1 z)
  tauto

/-- 分别删去三条轴上最小的若干项。任意两盒至少有两个坐标同向包含，
    故核心一旦相交，第三个坐标的前缀就产生过大的交集。 -/
theorem packing (v : ∀ i ∈ A,Box f g h X (F i))
    (p : ∀ i ∈ A,4*l ≤ (F i).card) (m : Apart F A l) :
    A.card*l ≤ X.card := by
  let V := fun i => core f g h (F i) l
  have z : Set.PairwiseDisjoint (A : Set J) V :=
    fun i u j r e => separate (v i u) (v j r) (m i u j r e)
  have c : A.biUnion V ⊆ X := by
    intro x t
    obtain ⟨i,r,y⟩ := mem_biUnion.mp t
    exact (v i r).1 (mem_filter.mp y).1
  have b := card_le_card c
  rw [card_biUnion z] at b
  exact le_trans (by rw [sum_const,smul_eq_mul] : A.card*l ≤ ∑ _ ∈ A,l)
    ((sum_le_sum fun i y => many f g h (p i y)).trans b)

end
end EpsNets3D.Transversals.Octant
