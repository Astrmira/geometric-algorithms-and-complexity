module

public import EpsNetsAnalysis.Transversals.TreePack.Spine

@[expose] public section

namespace EpsNets3D.Transversals.TreePack
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J κ : Type} [LinearOrder κ] [DecidableEq I] [DecidableEq J]
  {s p l n : ℕ} {f : I → κ} {U V W H L R S T : Finset I} {A B : Finset J}
  {E F : J → Finset I} {i j : J} {x y z : I}


omit [DecidableEq J]

theorem Stage.shift (h : Stage f E F A L U s l) (v : Paths f E)
    (sub : ∀ i ∈ A,F i ⊆ E i) (e : ∀ i ∈ A, below f E U i=V)
    (g : V.Nonempty) (r : i ∈ A) :
    Stage f E F A (L ∪ (E i ∩ spine f E U)) V s l := by
  obtain ⟨z,w⟩ := g
  have y (j) (u : j ∈ A) : z ∈ below f E U j := by rwa [e j u]
  have small : V ⊆ U := by rw [←e i r];exact v.small.trans sdiff_subset
  refine ⟨?_,?_,?_,?_⟩
  · exact fun j u => union_subset (h.shared j u) (v.prefix (y i r) (y j u))
  · intro x m u b
    rcases mem_union.mp m with p|p
    · exact h.early x p u (small b)
    exact v.preceding p (by rwa [e i r])
  · intro j u
    apply (h.large j u).trans
    apply card_le_card
    have t := retained (U:=U) (f:=f) (sub j u) L
    rw [e j u] at t
    apply t.trans (inter_subset_inter (Subset.refl _) (union_subset_union (union_subset_union
      (Subset.refl _) ?_) (Subset.refl _)))
    exact fun x m => mem_inter.mpr ⟨v.prefix (y j u) (y i r) m,(mem_inter.mp m).2⟩
  intro j u k a d c
  refine h.short j u k a d (c.inside (inter_subset_inter (inter_subset_inter ?_ (Subset.refl _))
    (Subset.refl _)))
  exact union_subset (union_subset subset_union_left
    ((inter_subset_right.trans (filter_subset ..)).trans subset_union_right))
    (small.trans subset_union_right)

def Budget (f : I → κ) (E F : J → Finset I) (s p l : ℕ) :=
  ∀ (A : Finset J) (L U : Finset I),Stage f E F A L U s l → (∀ i ∈ A,F i ⊆ E i) →
    Apart F A l → (∀ i ∈ A,(F i ∩ L).card < l) → U.card ≤ 2^p →
    A.card*l ≤ price (s+1) p*U.card

theorem Budget.combine (ih : Budget f E F s (p+1) l) (ip : Budget f E F (s+1) p l)
    (h : Stage f E F A L V (s+1) l) (a : 0 < l)
    (m : ∀ i ∈ A,F i ⊆ E i) (d : Apart F A l)
    (r : ∀ i ∈ A,tailMass s l ≤ (F i ∩ V).card)
    (b : V.card ≤ 2^p) : A.card*l ≤ price (s+1+1) (p+1)*V.card := by
  let C := A.filter fun i => l ≤ (F i ∩ L).card
  let D := A.filter fun i => ¬l ≤ (F i ∩ L).card
  have u : C ⊆ A := filter_subset ..
  have v : D ⊆ A := filter_subset ..
  have x : Apart F C l := fun i w j z => d i (u w) j (u z)
  have y : Apart F D l := fun i w j z => d i (v w) j (v z)
  have c := (h.restrict u).reduce (fun _ t => (mem_filter.mp t).2) x (fun i w => r i (u w))
  have f₁ := ih C ∅ V c (fun i w => m i (u w)) x (fun i _ => by simpa using a)
    (b.trans (Nat.pow_le_pow_right (by decide) (by omega)))
  have f₂ := ip D L V (h.restrict v) (fun i w => m i (v w)) y
    (fun i w => lt_of_not_ge (mem_filter.mp w).2) b
  have t : C.card+D.card=A.card := card_filter_add_card_filter_not ..
  rw [←t,add_mul]
  apply (Nat.add_le_add f₁ f₂).trans
  rw [←add_mul]
  exact Nat.mul_le_mul_right _ (by have := price_recur (s+1) p;omega)

end
end EpsNets3D.Transversals.TreePack
