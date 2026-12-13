module

public import EpsNetsAnalysis.TwoB.SweepColors

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X : Type} [Fintype X] {D : ℕ} [NeZero D] {A W : Finset X} {x y z : X}

def event (p : Prop) : ℕ := if p then 1 else 0
@[simp] theorem event_yes {p : Prop} (h : p) : event p = 1 := ite_eq_left h
@[simp] theorem event_no {p : Prop} (h : ¬p) : event p = 0 := ite_eq_right h

def samples (X : Type) [Fintype X] (D : ℕ) := Fintype.card (X → Fin D)

def takeZero (c : X → Fin D) := univ.filter (fun x => c x = 0)

@[simp] theorem in_zero {c : X → Fin D} : x ∈ takeZero c ↔ c x = 0 := by
  simp [takeZero]

theorem samples_pos (X : Type) [Fintype X] (D : ℕ) [NeZero D] : 0 < samples X D :=
  Fintype.card_pos

/-- 只给一个位置置换颜色。 -/
def permuteAt (x : X) (v : Fin D) : Equiv.Perm (X → Fin D) where
  toFun c y := if y = x then Equiv.swap 0 v (c y) else c y
  invFun c y := if y = x then Equiv.swap 0 v (c y) else c y
  left_inv c := by funext y; by_cases e : y = x <;> simp [e]
  right_inv c := by funext y; by_cases e : y = x <;> simp [e]

theorem pin_one (h : x ∉ A) (v : Fin D) :
    ∑ c : X → Fin D, event (insert x A ⊆ takeZero c) =
      ∑ c : X → Fin D, event (A ⊆ takeZero c ∧ c x = v) := by
  refine Fintype.sum_equiv (permuteAt x v) _ _ ?_
  intro c
  have e : (A ⊆ takeZero (permuteAt x v c)) ↔ A ⊆ takeZero c := by
    apply forall_congr'
    intro y
    apply forall_congr'
    intro a
    have n : y ≠ x := fun f => h (f ▸ a)
    simp [permuteAt,n]
  have u : permuteAt x v c x = v ↔ c x = 0 := by
    change (if x = x then Equiv.swap 0 v (c x) else c x) = v ↔ _
    rw [ite_eq_left rfl]
    exact ⟨fun m => (Equiv.swap 0 v).injective (m.trans (Equiv.swap_apply_left _ _).symm),
      fun m => by rw [m,Equiv.swap_apply_left]⟩
  rw [insert_subset_iff,in_zero,e,u,and_comm]

theorem pin_step (h : x ∉ A) (D : ℕ) [NeZero D] :
    D * (∑ c : X → Fin D, event (insert x A ⊆ takeZero c)) =
      ∑ c : X → Fin D, event (A ⊆ takeZero c) := by
  have a := sum_congr (s₁ := univ) rfl (fun v _ => pin_one h (v : Fin D))
  rw [sum_const,smul_eq_mul,card_univ,Fintype.card_fin,sum_comm] at a
  rw [a]
  apply sum_congr rfl
  intro c _
  by_cases e : A ⊆ takeZero c <;> simp [event,e]

theorem pinned (A : Finset X) (D : ℕ) [NeZero D] :
    D^A.card * (∑ c : X → Fin D, event (A ⊆ takeZero c)) = samples X D := by
  induction A using Finset.induction_on with
  | empty => simp [samples,event]
  | @insert x A hx ih =>
    rw [card_insert_of_notMem hx,pow_succ,mul_assoc,pin_step hx,ih]

theorem pinned2 (h : x ≠ y) (D : ℕ) [NeZero D] :
    D^2 * (∑ c : X → Fin D, event (x ∈ takeZero c ∧ y ∈ takeZero c)) = samples X D := by
  have e := pinned ({x,y} : Finset X) D
  simpa only [card_insert_of_notMem (by simpa only [mem_singleton] using h : x ∉ ({y} : Finset X)),
    card_singleton,insert_subset_iff,singleton_subset_iff] using e

theorem pinned3 (u : x ≠ y) (v : x ≠ z) (w : y ≠ z) (D : ℕ) [NeZero D] :
    D^3 * (∑ c : X → Fin D, event (x ∈ takeZero c ∧ y ∈ takeZero c ∧ z ∈ takeZero c)) =
      samples X D := by
  have e := pinned ({x,y,z} : Finset X) D
  rw [card_insert_of_notMem (by simp [u,v]),card_insert_of_notMem (by simp [w]),card_singleton] at e
  simpa only [insert_subset_iff,singleton_subset_iff] using e

theorem sample_sum (X : Type) [Fintype X] (D : ℕ) [NeZero D] :
    D*(∑ c : X → Fin D, (takeZero c).card) = Fintype.card X*samples X D := by
  have h := sum_congr (s₁ := (univ : Finset X)) rfl (fun x _ => pinned {x} D)
  simp only [card_singleton,pow_one,← mul_sum,sum_const,card_univ,smul_eq_mul,
    singleton_subset_iff] at h
  rw [sum_comm] at h
  rw [← h]
  congr 1
  apply sum_congr rfl
  intro c _
  simp [event,takeZero]

omit [Fintype X] in
theorem twoHit_le (W Z : Finset X) :
    twoHit W Z ≤ ∑ x ∈ W, ∑ y ∈ W.erase x, event (x ∈ Z ∧ y ∈ Z) := by
  unfold twoHit
  split
  next h =>
    obtain ⟨x,hx,y,hy,n⟩ := one_lt_card.mp h
    obtain ⟨a,b⟩ := mem_inter.mp hx
    obtain ⟨c,d⟩ := mem_inter.mp hy
    have e : y ∈ W.erase x := mem_erase.mpr ⟨n.symm,c⟩
    apply le_trans _ (single_le_sum (fun _ _ => Nat.zero_le _) a)
    apply le_trans _ (single_le_sum (fun _ _ => Nat.zero_le _) e)
    simp [event,b,d]
  next => exact Nat.zero_le _

theorem twoHit_sum (W : Finset X) (D : ℕ) [NeZero D] :
    D^2 * (∑ c : X → Fin D, twoHit W (takeZero c)) ≤ W.card^2*samples X D := by
  apply (Nat.mul_le_mul_left _ (sum_le_sum
    (fun c _ => twoHit_le W (takeZero (c : X → Fin D))))).trans
  rw [sum_comm,mul_sum]
  have q (x : X) :
      D^2 * (∑ c : X → Fin D, ∑ y ∈ W.erase x, event (x ∈ takeZero c ∧ y ∈ takeZero c)) ≤
        W.card*samples X D := by
    rw [sum_comm,mul_sum]
    have eq := sum_congr (s₁ := W.erase x) rfl
      (fun y e => pinned2 (mem_erase.mp e).1.symm D)
    rw [eq,sum_const,smul_eq_mul]
    exact Nat.mul_le_mul_right _ (card_le_card (erase_subset _ _))
  apply (sum_le_sum (fun x _ => q x)).trans_eq
  rw [sum_const,smul_eq_mul,← mul_assoc,sq]

end
end EpsNets3D.TwoB.Upper
