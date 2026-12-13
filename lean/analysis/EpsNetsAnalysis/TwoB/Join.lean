module

public import EpsNetsAnalysis.TwoB.Core

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {J : Type} (z : J) (A : Layout {j // j ≠ z}) (O : Layout A.Port)
variable {B : Type} [Fintype B] (block : A.Port → B)

/-- 外列在新端口占据新秩，内列保留旧秩。 -/
def place : (O.Item ⊕ (O.Port × A.Item)) → ((O.Port × A.Port) × J)
  | .inl v => (O.owner v, z)
  | .inr (g,v) => ((g,A.home v), A.rank v)

theorem place_bijective : Function.Bijective (place z A O) := by
  constructor
  · rintro (v|⟨g,v⟩) (w|⟨h,w⟩) e
    · exact congrArg Sum.inl (O.owner.injective (congrArg Prod.fst e))
    · exact ((A.rank w).property (congrArg Prod.snd e.symm)).elim
    · exact ((A.rank v).property (congrArg Prod.snd e)).elim
    · obtain ⟨eg,er⟩ := Prod.mk.inj e
      obtain ⟨rfl, eh⟩ := Prod.mk.inj eg
      have ev := A.owner.injective (Prod.ext eh (Subtype.ext er))
      rw [ev]
  · rintro ⟨⟨g,i⟩,j⟩
    by_cases hj : j = z
    · refine ⟨.inl (O.owner.symm (g,i)), ?_⟩
      simp [place,hj]
    · refine ⟨.inr (g,A.owner.symm (i,⟨j,hj⟩)), ?_⟩
      simp [place,Layout.home,Layout.rank]

def joinedHit : (O.Row ⊕ (O.Port × A.Row) ⊕ (O.Port × B)) →
    (O.Item ⊕ (O.Port × A.Item)) → Prop
  | .inl x, .inl v => O.hit x v
  | .inr (.inl (g,x)), .inr (h,v) => g = h ∧ A.hit x v
  | .inr (.inr (g,b)), .inl v => g = O.home v ∧ b = block (O.rank v)
  | _, _ => False

def joined : Layout J where
  Port := O.Port × A.Port
  Item := O.Item ⊕ (O.Port × A.Item)
  Row := O.Row ⊕ (O.Port × A.Row) ⊕ (O.Port × B)
  owner := Equiv.ofBijective _ (place_bijective z A O)
  hit := joinedHit z A O block

theorem product_vote {X Y : Type} [Fintype X] [Fintype Y] (a : X) (p : Y → Prop) :
    (∑ x : X × Y, bit (x.1 = a ∧ p x.2)) = ∑ y, bit (p y) := by
  rw [Fintype.sum_prod_type]
  simp only [bit_and, ← Finset.mul_sum, ← Finset.sum_mul]
  simp [bit]

theorem meet_vote {X Y : Type} [Fintype X] [Fintype Y] (a b : X) (p q : Y → Prop) :
    (∑ x : X × Y, bit ((x.1 = a ∧ p x.2) ∧ x.1 = b ∧ q x.2)) =
        bit (a = b) * ∑ y, bit (p y ∧ q y) := by
  by_cases e : a = b
  · subst b
    rw [← product_vote a (fun y => p y ∧ q y)]
    simp only [bit_true, one_mul]
    apply sum_congr rfl
    intro i _
    apply bit_congr
    tauto
  · have h : ∀ x : X, x = a → x ≠ b := fun x hx => hx.symm ▸ e
    simp [bit, e, and_assoc, and_left_comm, and_comm]
    exact fun x _ _ _ => h x

theorem count_merge {r M f g a b n k : ℕ}
    (hg : 2 ≤ g) (hb : M*b ≤ f + M)
    (hi : M*n + M*(2*(r+1)) ≤ (r+1)*a + M*(2*(r+1))*f)
    (ho : M*k + M*(2*r) ≤ r*(g*f) + M*(2*r)*g) :
    M * (k + (g*n + g*b)) + M*(2*(r+1)) ≤
      (r+1) * (g*f + g*a) + M*(2*(r+1))*(g*f) := by
  have h₁ := Nat.mul_le_mul_left g hi
  have h₂ := Nat.mul_le_mul_left g hb
  have h₃ := Nat.mul_le_mul_left M hg
  linarith only [h₁,h₂,h₃,ho]

theorem joined_counts {r M : ℕ} (hA : Counts A (r+1) M) (hO : Counts O r M)
    (bw : ∀ b, (∑ i, bit (b = block i)) ≤ M)
    (bn : M * Fintype.card B ≤ Fintype.card A.Port + M) :
    Counts (joined z A O block) (r+1) M := by
  constructor
  · change 2 ≤ Fintype.card (O.Port × A.Port)
    rw [Fintype.card_prod]
    exact hO.two.trans (Nat.le_mul_of_pos_right _ (lt_of_lt_of_le (by decide) hA.two))
  · change ∀ v : O.Item ⊕ (O.Port × A.Item),
      (∑ x, bit (joinedHit z A O block x v)) = _
    rintro (v|⟨g,v⟩)
    · simp only [Fintype.sum_sum_type, joinedHit, bit_false, sum_const_zero, zero_add,
        product_vote (O.home v) (fun j => j = block (O.rank v)), hO.uniform]
      simp [bit]
    · simp only [Fintype.sum_sum_type, joinedHit, bit_false, sum_const_zero, zero_add,
        add_zero, product_vote g (fun i => A.hit i v), hA.uniform]
  · change ∀ x : O.Row ⊕ (O.Port × A.Row) ⊕ (O.Port × B),
      (∑ v, bit (joinedHit z A O block x v)) ≤ _
    rintro (x|⟨g,x⟩|⟨g,b⟩)
    · simpa [Fintype.sum_sum_type, joinedHit] using hO.cap x
    · simp only [Fintype.sum_sum_type, joinedHit, bit_false, sum_const_zero, zero_add]
      simp_rw [eq_comm (a := g)]
      rw [product_vote]
      exact hA.cap _
    · simp only [Fintype.sum_sum_type, joinedHit, bit_false, sum_const_zero, add_zero]
      have eq : (∑ v, bit (g = O.home v ∧ b = block (O.rank v))) =
          ∑ w : O.Port × A.Port, bit (w.1 = g ∧ b = block w.2) :=
        Fintype.sum_equiv O.owner _ _ (fun _ => by apply bit_congr; exact and_congr eq_comm Iff.rfl)
      rw [eq, product_vote g (fun i => b = block i)]
      exact bw b

  · change ∀ v w : O.Item ⊕ (O.Port × A.Item), v ≠ w →
      (∑ x, bit (joinedHit z A O block x v ∧ joinedHit z A O block x w)) +
        bit ((place z A O v).1 = (place z A O w).1) ≤ 1
    rintro (v|⟨g,v⟩) (w|⟨h,w⟩) ne
    · have diff : v ≠ w := fun e => ne (congrArg Sum.inl e)
      have hp := O.owner.injective.ne diff
      simp only [Fintype.sum_sum_type, joinedHit, false_and, bit_false, sum_const_zero,
        zero_add, place, hp, add_zero, meet_vote (O.home v) (O.home w) (fun b => b = block (O.rank v))
          (fun b => b = block (O.rank w))]
      have hn : (∑ j : B, bit (j = block (O.rank v) ∧ j = block (O.rank w))) ≤ 1 := by
        apply le_trans (b := ∑ j : B, bit (j = block (O.rank v)))
        · apply sum_le_sum
          intro j _
          by_cases e : j = block (O.rank v) <;> simp [bit,e]
          split <;> omega
        · simp [bit]
      have lt := Nat.mul_le_mul_left (bit (O.home v = O.home w)) hn
      rw [mul_one] at lt
      exact le_trans (Nat.add_le_add_left lt _) (hO.linear _ _ diff)
    · simp only [Fintype.sum_sum_type, joinedHit, false_and, and_false, bit_false,
        sum_const_zero, zero_add]
      exact bit_le _
    · simp only [Fintype.sum_sum_type, joinedHit, false_and, and_false, bit_false,
        sum_const_zero, zero_add]
      exact bit_le _
    · simp only [Fintype.sum_sum_type, joinedHit, false_and, bit_false, sum_const_zero,
        zero_add, add_zero, place, meet_vote g h (fun i => A.hit i v) (fun i => A.hit i w), Prod.mk.injEq]
      by_cases e : g = h
      · subst h
        have diff : v ≠ w := fun e => ne (by rw [e])
        simpa only [bit_true, one_mul, true_and] using hA.linear _ _ diff
      · simp [e]
  · change M * Fintype.card (O.Row ⊕ (O.Port × A.Row) ⊕ (O.Port × B)) + _ ≤
      _ * Fintype.card (O.Item ⊕ (O.Port × A.Item)) +
        _ * Fintype.card (O.Port × A.Port)
    have co : Fintype.card O.Item = Fintype.card O.Port * Fintype.card A.Port :=
      (Fintype.card_congr O.owner).trans (Fintype.card_prod _ _)
    have ho := hO.size
    simp only [Fintype.card_sum, Fintype.card_prod, co] at ho ⊢
    exact count_merge hO.two bn hA.size ho

end
end EpsNets3D.TwoB
