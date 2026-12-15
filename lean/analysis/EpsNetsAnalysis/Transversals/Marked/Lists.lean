module

public import EpsNetsAnalysis.Transversals.Marked.Packing
public import EpsNetsAnalysis.Transversals.Ordered.Cover

@[expose] public section

namespace EpsNets3D.Transversals.Marked
noncomputable section
open scoped Classical
open Finset Ordered

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W : Finset I} {A : Finset J} {F M : J → Finset I}

variable {C : Type} [Fintype I] [Fintype J] [DecidableEq J] [DecidableEq C]
    {tag : J → C} {ord : C → I → κ} {L : C → Finset I} {h k : ℕ}

structure Lists (M F : J → Finset I) (tag : J → C) (ord : C → I → κ)
    (L : C → Finset I) (s h : ℕ) : Prop where
  trace : ∀ j,M j ⊆ F j
  sub : ∀ j,M j ⊆ L (tag j)
  short : ∀ i j,i ≠ j → tag i=tag j →
    ¬Alt (ord (tag i)) (L (tag i)) (M i \ F j) (M j \ F i) s
  bound : ∀ x,∃ Z : Finset C,Z.card ≤ h ∧ ∀ j,x ∈ L (tag j) → tag j ∈ Z

theorem Lists.count (g : Lists M F tag ord L s h) (a : 0 < l)
    (p0 : Fintype.card I ≤ 2^p ∨ Fintype.card J ≤ 2^p)
    (sep : Apart F A l) (v : ∀ j,4^s*l ≤ (M j).card) :
    A.card*l ≤ price s p * (h*Fintype.card I) := by
  let Z := A.image tag
  have y : ∑ c ∈ Z,(L c).card ≤ h*Fintype.card I := by
    apply occurrences
    intro i
    obtain ⟨W,b,e⟩ := g.bound i
    refine (card_le_card ?_).trans b
    intro c m
    obtain ⟨k,l⟩ := mem_filter.mp m
    obtain ⟨j,_,rfl⟩ := mem_image.mp k
    exact e j l
  have z (c) : (A.filter fun j => tag j=c).card*l ≤ price s p * (L c).card := by
    apply marked_packing (f:=ord c) (F:=F) (M:=M) a
    · constructor
      · exact fun j _ => g.trace j
      · intro j u
        obtain ⟨_,rfl⟩ := mem_filter.mp u
        rw [inter_eq_left.mpr (g.sub _)]
        exact v j
      · exact fun i u j w => sep i (mem_filter.mp u).1 j (mem_filter.mp w).1
      intro i u j w e
      obtain ⟨_,rfl⟩ := mem_filter.mp u
      exact g.short i j e (mem_filter.mp w).2.symm
    rcases p0 with b|b
    · exact .inl ((card_le_univ _).trans (b.trans (Nat.le_mul_of_pos_right _ a)))
    exact .inr ((card_le_univ _).trans b)
  have e : A.card = ∑ c ∈ Z,(A.filter fun j => tag j=c).card :=
    card_eq_sum_card_fiberwise (f:=tag) (fun _ h => mem_image_of_mem _ h)
  rw [e,sum_mul]
  apply (sum_le_sum (fun i _ => z i)).trans
  rw [←mul_sum]
  exact Nat.mul_le_mul_left _ y


theorem representatives (g : Lists M F tag ord L s h) (a : 0 < l)
    (p0 : Fintype.card I ≤ 2^p ∨ Fintype.card J ≤ 2^p)
    (v : ∀ j,4^s*l ≤ (M j).card) :
    ∃ B : Finset J, B.card*l ≤ price s p * (h*Fintype.card I) ∧
      ∀ j,∃ i ∈ B,l ≤ (F i ∩ F j).card := by
  have ht : ∀ j,l ≤ (F j).card := fun j =>
    (Nat.le_mul_of_pos_left _ (show 0 < 4^s by positivity)).trans
      ((v j).trans (card_le_card (g.trace j)))
  obtain ⟨B,hb,hc⟩ := Ordered.maximal ht
  exact ⟨B,g.count a p0 hb v,hc⟩

end
end EpsNets3D.Transversals.Marked
