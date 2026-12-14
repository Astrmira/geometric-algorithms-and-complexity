module

public import EpsNetsAnalysis.Transversals.TreePack.Children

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

theorem Budget.step (ih : Budget f E F s (p+1) l) (ip : Budget f E F (s+1) p l)
    (v : Paths f E) (a : 0 < l) : Budget f E F (s+1) (p+1) l := by
  intro A L U h m d k b
  let P := fun i => 4^(s+1+1)*l ≤ (F i ∩ spine f E U).card
  let C := A.filter P
  let D := A.filter fun i => ¬P i
  have u : C ⊆ A := filter_subset ..
  have w : D ⊆ A := filter_subset ..
  have r := (h.restrict u).heavy v (fun i x => m i (u x))
    (fun i x j y => d i (u x) j (u y)) a b (fun i x => (mem_filter.mp x).2)
  have z := ih.children ip (h.restrict w) a v (fun i x => m i (w x))
    (fun i x j y => d i (w x) j (w y)) b
    (fun i x => h.light (w x) (m i (w x)) (k i (w x)) (lt_of_not_ge (mem_filter.mp x).2))
  have q : C.card+D.card=A.card := card_filter_add_card_filter_not ..
  rw [←q,add_mul]
  apply (Nat.add_le_add r z).trans_eq
  rw [←mul_add,add_comm (spine f E U).card,card_sdiff_add_card_eq_card
    (show spine f E U ⊆ U from filter_subset ..)]

theorem Budget.zero (a : 0 < l) (p : ℕ) : Budget f E F 0 p l := by
  intro A L U h _ _ k _
  rcases A.eq_empty_or_nonempty with e|⟨i,m⟩
  · simp [e]
  have c : A.card ≤ 1 := by
    apply card_le_one.mpr
    intro j v n w
    by_contra! d
    obtain ⟨x,_⟩ := card_pos.mp
      ((show 0 < 4^(0+1)*l by positivity).trans_le (h.current m (k _ m)))
    exact h.short j v n w d ⟨fun _ => x,fun _ _ _ _ => le_rfl,by simp⟩
  have y := (h.current m (k _ m)).trans (card_le_card inter_subset_right)
  exact (Nat.mul_le_mul_right l (c.trans (by decide : 1 ≤ 4^(0+1)))).trans
    (y.trans (Nat.le_mul_of_pos_left _ (by have := price_pos (0+1) p;omega)))

theorem Budget.one (a : 0 < l) (s : ℕ) : Budget f E F s 0 l := by
  intro A L U h _ _ k b
  rcases A.eq_empty_or_nonempty with e|⟨i,m⟩
  · simp [e]
  have t := (h.current m (k _ m)).trans ((card_le_card inter_subset_right).trans b)
  rw [pow_zero,pow_succ',mul_assoc] at t
  have y : 0 < 4^s*l := by positivity
  omega

/-- 分叉之后不再限制交替。总价只多用线序估计的一个阶数。 -/
theorem packing (v : Paths f E) (a : 0 < l) (m : ∀ i ∈ A,F i ⊆ E i)
    (r : Apart F A l) (b : U.card ≤ 2^p)
    (y : ∀ i ∈ A,4^(s+2)*l ≤ (F i ∩ U).card)
    (h : ∀ i ∈ A,∀ j ∈ A,i ≠ j → ¬Alt f (common E U i j) (F i) (F j) s) :
    A.card*l ≤ price (s+1) p*U.card := by
  have bound (s p : ℕ) : Budget f E F s p l := by
    induction s generalizing p with
    | zero => exact Budget.zero a p
    | succ s ih =>
      induction p with
      | zero => exact Budget.one a _
      | succ p ip => exact (ih _).step ip v a
  exact bound s p A ∅ U ⟨fun _ _ => empty_subset _,by simp [Before],
    by simpa [tailMass] using y,by simpa using h⟩ m r (fun _ _ => by simpa using a) b

end
end EpsNets3D.Transversals.TreePack
