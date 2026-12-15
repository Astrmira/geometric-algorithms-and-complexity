module

public import EpsNetsAnalysis.Transversals.Priority.Greedy

@[expose] public section

namespace EpsNets3D.Transversals.Priority
noncomputable section
open scoped Classical
open Finset

variable {α β : Type} [LinearOrder β] {S : Finset α} {B : Finset β}
    {a : α → β} {U : β → Finset α} {J : β → ℕ} {q k L : ℕ}

def active (S : Finset α) (a : α → β) (U : β → Finset α) := S.filter fun i => i ∈ U (a i)

def later (B : Finset β) (a : α → β) (U : β → Finset α) (i : α) :=
  B.filter fun b => a i < b ∧ i ∈ U b

theorem count (B : Finset β) (S : Finset α) (a : α → β) (U : β → Finset α) :
    ∑ i ∈ S, (later B a U i).card =
      ∑ b ∈ B, (S.filter fun i => a i < b ∧ i ∈ U b).card := by
  simp only [later,card_filter]
  exact sum_comm

theorem active_sum (ha : ∀ i ∈ S, a i ∈ B) (U : β → Finset α) :
    ∑ b ∈ B, (S.filter fun i => a i = b ∧ i ∈ U b).card = (active S a U).card := by
  have he (b : β) :
      (S.filter fun i => a i = b ∧ i ∈ U b) = (active S a U).filter fun i => a i = b := by
    ext i
    simp only [active,mem_filter]
    by_cases h : a i = b <;> simp [h,and_comm]
  simp_rw [he]
  rw [sum_card_fiberwise_eq_card_filter,filter_true_of_mem]
  exact fun i hi => ha _ (mem_filter.mp hi).1

theorem membership_bound (ha : ∀ i ∈ S, a i ∈ B)
    (hc : ∀ b ∈ B, q * J b ≤ (S.filter fun i => a i = b ∧ i ∈ U b).card)
    (he : ∀ b ∈ B, (S.filter fun i => a i < b ∧ i ∈ U b).card ≤ k * J b) :
    q * ∑ b ∈ B, J b ≤ (active S a U).card ∧
    ∑ i ∈ active S a U, (later B a U i).card ≤ k * ∑ b ∈ B, J b := by
  constructor
  · rw [mul_sum,← active_sum ha]
    exact sum_le_sum hc
  · refine (sum_le_sum_of_subset (show active S a U ⊆ S from filter_subset ..)).trans ?_
    rw [count, mul_sum]
    exact sum_le_sum he

theorem half {T : Finset α} {f : α → ℕ} {j : ℕ}
    (hg : q*j ≤ T.card) (he : ∑ i ∈ T, f i ≤ k*j)
    (hk : 2*k ≤ L*q) (hl : 0 < L) :
    T.card ≤ 2*(T.filter fun i => f i < L).card := by
  let C := T.filter fun i => ¬f i < L
  have hu : L * C.card ≤ k*j := by
    calc
      _ = ∑ _i ∈ C, L := by simp [Nat.mul_comm]
      _ ≤ ∑ i ∈ C, f i := sum_le_sum fun i hi => not_lt.mp (mem_filter.mp hi).2
      _ ≤ _ := (sum_le_sum_of_subset (filter_subset ..)).trans he
  have hc : 2*C.card ≤ T.card := by
    apply Nat.le_of_mul_le_mul_left _ hl
    calc L * (2*C.card)
      _ = 2*(L*C.card) := by rw [Nat.mul_left_comm]
      _ ≤ 2*(k*j) := Nat.mul_le_mul_left 2 hu
      _ = 2*k*j := (Nat.mul_assoc ..).symm
      _ ≤ L*q*j := Nat.mul_le_mul_right j hk
      _ = L*(q*j) := Nat.mul_assoc ..
      _ ≤ L*T.card := Nat.mul_le_mul_left L hg
  have eq := card_filter_add_card_filter_not (s:=T) (fun i => f i < L)
  change (T.filter _).card + C.card = T.card at eq
  omega

end
end EpsNets3D.Transversals.Priority
