module

public import EpsNetsAnalysis.Transversals.Cross.Double

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


variable {P Q : I → Prop} {C : ℝ}

def failSet (X : Finset I) (P : I → Prop) := X.filter fun x => ¬P x

theorem failure : x ∈ failSet X P ↔ x ∈ X ∧ ¬P x := mem_filter

/-- 例外标号数乘以统一的指数因子后至多为 C。 -/
def Most (X : Finset I) (K C : ℝ) (P : I → Prop) :=
  exp K*((failSet X P).card:ℝ) ≤ C

theorem Most.mono (h : Most X K u P) (r : ∀ x ∈ X,P x → Q x) (b : u ≤ v) :
    Most X K v Q := by
  apply le_trans _ (h.trans b)
  apply mul_le_mul_of_nonneg_left _ (exp_pos K).le
  apply Nat.cast_le.mpr
  apply card_le_card
  intro x m
  obtain ⟨a,f⟩ := failure.mp m
  exact failure.mpr ⟨a,fun t => f (r x a t)⟩

theorem Most.all (r : ∀ x ∈ X,P x) (b : 0 ≤ C) : Most X K C P := by
  have h : (X.filter fun x => ¬P x) = ∅ := by
    ext;simp only [mem_filter,notMem_empty,iff_false]
    exact fun ⟨m,f⟩ => f (r _ m)
  simpa only [Most,failSet,h,card_empty,Nat.cast_zero,mul_zero] using b

theorem Most.both (h : Most X K u P) (g : Most X K v Q) :
    Most X K (u+v) (fun x => P x ∧ Q x) := by
  let R := fun x => P x ∧ Q x
  have t : failSet X R ⊆
      (failSet X P) ∪ (failSet X Q) := by
    intro x m
    obtain ⟨a,b⟩ := failure.mp m
    change ¬(P x ∧ Q x) at b
    by_cases r : P x
    · exact mem_union_right _ (failure.mpr ⟨a,fun y => b ⟨r,y⟩⟩)
    exact mem_union_left _ (failure.mpr ⟨a,r⟩)
  unfold Most
  apply le_trans (mul_le_mul_of_nonneg_left
    (Nat.cast_le.mpr ((card_le_card t).trans (card_union_le ..))) (exp_pos K).le)
  rw [Nat.cast_add,mul_add]
  exact add_le_add h g

theorem Most.each {B : Finset J} {A : J → I → Prop}
    (h : ∀ j ∈ B,Most X K C (A j)) :
    Most X K (B.card*C) (fun x => ∀ j ∈ B,A j x) := by
  let E := fun j => failSet X (A j)
  let R := fun x => ∀ j ∈ B,A j x
  have t : failSet X R ⊆ B.biUnion E := by
    intro x m
    obtain ⟨a,b⟩ := failure.mp m
    unfold R at b
    push Not at b
    obtain ⟨j,c,d⟩ := b
    exact mem_biUnion.mpr ⟨j,c,failure.mpr ⟨a,d⟩⟩
  unfold Most
  apply le_trans (mul_le_mul_of_nonneg_left
    (Nat.cast_le.mpr ((card_le_card t).trans (card_biUnion_le ..))) (exp_pos K).le)
  rw [Nat.cast_sum,mul_sum]
  exact (sum_le_sum (fun j b => (show exp K*((E j).card:ℝ) ≤ C from h j b))).trans_eq
    (by rw [sum_const,nsmul_eq_mul])

end
end EpsNets3D.Transversals.Cross
