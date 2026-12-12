module

public import EpsNetsAnalysis.BinaryGrid
public import Mathlib.Algebra.Order.BigOperators.Ring.Finset

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

variable {α β : Type}

/-- 一次复制只用自然数计数。对角项单独支付，选出的两个字母保证不同。 -/
theorem duplicate (A : Finset α) (B : Finset β) (p : α → β → Prop)
    (R : ℕ) (hR : 0 < R) (big : 2*R^2 ≤ A.card) (hb : B.Nonempty)
    (dense : A.card*B.card ≤ R*(∑ a ∈ A, (B.filter (p a)).card)) :
    ∃ a ∈ A, ∃ b ∈ A, a ≠ b ∧
      B.card ≤ 4*R^2*(B.filter (fun x => p a x ∧ p b x)).card := by
  let f := fun x => (A.filter (fun a => p a x)).card
  let g := fun a b => (B.filter (fun x => p a x ∧ p b x)).card
  have den : A.card*B.card ≤ R*∑ x ∈ B, f x := by
    unfold f
    simp only [card_filter] at dense ⊢
    rw [sum_comm] at dense
    exact dense
  have eq : ∑ x ∈ B, (f x)^2 = ∑ a ∈ A, ∑ b ∈ A, g a b := by
    have e (x : β) : (f x)^2 = ∑ a ∈ A, ∑ b ∈ A, if p a x ∧ p b x then 1 else 0 := by
      simp only [f,sq,card_filter,sum_mul,mul_sum]
      apply sum_congr rfl
      intro a _
      apply sum_congr rfl
      intro b _
      by_cases h : p a x <;> simp [h]
    simp only [e,g,card_filter]
    rw [sum_comm]
    exact sum_congr rfl fun _ _ => sum_comm
  have cs : (∑ x ∈ B, f x)^2 ≤ B.card*(∑ x ∈ B, (f x)^2) := by
    simpa using sum_mul_sq_le_sq_mul_sq B (fun _ => (1:ℕ)) f
  rw [eq] at cs
  have lo : (A.card*B.card)^2 ≤ R^2*(B.card*(∑ a ∈ A, ∑ b ∈ A, g a b)) := by
    apply (Nat.pow_le_pow_left den 2).trans
    rw [mul_pow]
    exact Nat.mul_le_mul_left _ cs
  by_contra! hn
  have hi (a : α) (ha : a ∈ A) (b : α) (hb' : b ∈ A) :
      4*R^2*g a b ≤ B.card + if b = a then 4*R^2*B.card else 0 := by
    split
    · exact (Nat.mul_le_mul_left _ (card_filter_le _ _)).trans (Nat.le_add_left _ _)
    · rename_i h
      exact (hn a ha b hb' (Ne.symm h)).le.trans (Nat.le_add_right _ _)
  have row (a : α) (ha : a ∈ A) :
      4*R^2*(∑ b ∈ A,g a b) ≤ A.card*B.card + 4*R^2*B.card := by
    have u := sum_le_sum (hi a ha)
    rw [← mul_sum,sum_add_distrib,sum_const,smul_eq_mul,sum_ite_eq',ite_eq_left ha] at u
    exact u
  have all := sum_le_sum row
  rw [← mul_sum,sum_const,smul_eq_mul] at all
  have up : 4*R^2*(∑ a ∈ A, ∑ b ∈ A, g a b) ≤ 3*A.card^2*B.card := by
    linarith only [all,Nat.mul_le_mul_right (A.card*B.card) big]
  have ha : 0 < A.card := lt_of_lt_of_le (by positivity) big
  have hb' := card_pos.mpr hb
  linarith only [lo,Nat.mul_le_mul_right B.card up,show 0 < A.card^2*B.card^2 by positivity]

private theorem same_card (B : Finset β) (p : β → Prop) (d e : DecidablePred p) :
    (@Finset.filter β p d B).card = (@Finset.filter β p e B).card := by
  rw [Subsingleton.elim d e]

theorem rectangle (A : Finset α) (B : Finset β) (p : α → α → β → Prop)
    (r : ℕ) (big : 2^(4*r+5) ≤ A.card) (hb : B.Nonempty)
    (dense : A.card*(A.card*B.card) ≤ 2^r*∑ a ∈ A, ∑ b ∈ A, (B.filter (p a b)).card) :
    ∃ a ∈ A, ∃ b ∈ A, ∃ c ∈ A, ∃ d ∈ A, a ≠ b ∧ c ≠ d ∧
      B.card ≤ 2^(4*r+6)*(B.filter (fun x =>
        (p a c x ∧ p b c x) ∧ (p a d x ∧ p b d x))).card := by
  have e : 2*(2^r)^2 ≤ A.card := by
    rw [← pow_mul,← pow_succ']
    exact (Nat.pow_le_pow_right (by decide) (by omega)).trans big
  have ha : A.Nonempty := card_pos.mp (lt_of_lt_of_le (by positivity) e)
  have prod (f : α → β → Prop) :
      ((A ×ˢ B).filter (fun z => f z.1 z.2)).card = ∑ b ∈ A, (B.filter (f b)).card := by
    simp only [card_filter,sum_product]
  obtain ⟨a,ha,b,hb',ne,h⟩ := duplicate A (A ×ˢ B) (fun a z => p a z.1 z.2) (2^r)
    (by positivity) e (ha.product hb) (by rw [card_product]; simp only [prod]; exact dense)
  have h' : A.card*B.card ≤ 4*(2^r)^2*∑ y ∈ A, (B.filter (fun x => p a y x ∧ p b y x)).card := by
    simpa only [card_product,card_filter,sum_product] using h
  have e' : 2*(4*(2^r)^2)^2 ≤ A.card := by
    rw [show (4:ℕ) = 2^2 by decide,← pow_mul (2:ℕ) r 2,← pow_add,← pow_mul,← pow_succ']
    exact (Nat.pow_le_pow_right (by decide) (by omega)).trans big
  obtain ⟨c,hc,d,hd,ne',hh⟩ := duplicate A B (fun b' x => p a b' x ∧ p b b' x)
    (4*(2^r)^2) (by positivity) e' hb (by
      refine h'.trans_eq ?_
      congr 1
      exact sum_congr rfl (fun y _ => same_card _ _ _ _))
  refine ⟨a,ha,b,hb',c,hc,d,hd,ne,ne',?_⟩
  rw [show 4*(4*((2:ℕ)^r)^2)^2 = 2^(4*r+6) by
    rw [show (4:ℕ) = 2^2 by decide,← pow_mul (2:ℕ) r 2,← pow_add,← pow_mul,← pow_add]
    congr 1; omega] at hh
  apply hh.trans_eq
  congr 1
  exact same_card _ _ _ _

end
end EpsNets3D.DenseGrid
