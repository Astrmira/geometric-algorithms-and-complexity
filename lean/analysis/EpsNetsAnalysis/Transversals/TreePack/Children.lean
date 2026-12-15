module

public import EpsNetsAnalysis.Transversals.TreePack.Shift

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

theorem charge (h : Paths f E) {q : ℕ}
    (t : ∀ V ∈ A.image (below f E U),
      (A.filter fun i => below f E U i=V).card*l ≤ q*V.card) :
    A.card*l ≤ q*(U \ spine f E U).card := by
  let W := A.image (below f E U)
  have dis : Set.PairwiseDisjoint (W : Set (Finset I)) (fun v => v) := by
    intro u a v b n
    obtain ⟨i,_,rfl⟩ := mem_image.mp a
    obtain ⟨j,_,rfl⟩ := mem_image.mp b
    exact disjoint_left.mpr fun z x y => n (Subset.antisymm (h.identify x y) (h.identify y x))
  have sub : W.biUnion (fun v => v) ⊆ U \ spine f E U := by
    intro y m
    obtain ⟨v,a,c⟩ := mem_biUnion.mp m
    obtain ⟨i,_,rfl⟩ := mem_image.mp a
    exact h.small c
  have c := card_le_card sub
  rw [card_biUnion dis] at c
  have r : A.card = ∑ V ∈ W,(A.filter fun i => below f E U i=V).card :=
    card_eq_sum_card_fiberwise (f:=below f E U) (fun _ m => mem_image_of_mem _ m)
  rw [r,sum_mul]
  exact (sum_le_sum t).trans (by rw [←mul_sum];exact Nat.mul_le_mul_left _ c)

theorem Budget.children (ih : Budget f E F s (p+1) l) (ip : Budget f E F (s+1) p l)
    (h : Stage f E F A L U (s+1) l) (a : 0 < l) (v : Paths f E)
    (m : ∀ i ∈ A,F i ⊆ E i) (d : Apart F A l) (b : U.card ≤ 2^(p+1))
    (r : ∀ i ∈ A,tailMass s l ≤ (F i ∩ below f E U i).card) :
    A.card*l ≤ price (s+1+1) (p+1)*(U \ spine f E U).card := by
  apply charge v
  intro V w
  obtain ⟨i,g,y⟩ := mem_image.mp w
  let B := A.filter fun j => below f E U j=V
  have u : B ⊆ A := filter_subset ..
  have t : ∀ j ∈ B,below f E U j=V := fun _ x => (mem_filter.mp x).2
  have sub : ∀ j ∈ B,F j ⊆ E j := fun _ x => m _ (u x)
  have small : V.card ≤ 2^p := by
    have c := (v.half (i:=i)).trans b
    rw [pow_succ',y] at c
    omega
  have z : V.Nonempty := by
    have c := (r i g).trans (card_le_card inter_subset_right)
    rw [y] at c
    exact card_pos.mp ((show 0 < tailMass s l by unfold tailMass;positivity).trans_le c)
  have e := (h.restrict u).shift v sub t z (mem_filter.mpr ⟨g,y⟩ : i ∈ B)
  exact ih.combine ip e a sub (fun j x k p => d j (u x) k (u p)) (fun j x => by
    rw [←t j x];exact r j (u x)) small

end
end EpsNets3D.Transversals.TreePack
