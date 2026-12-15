module

public import Mathlib.LinearAlgebra.Matrix.Notation
public import Mathlib.Data.Fintype.Card
public import Mathlib.Tactic.FinCases
public import Mathlib.Tactic.Linarith
public import Mathlib.Data.Fintype.Prod

@[expose] public section

namespace EpsNets3D.Transversals.Orthants
noncomputable section
open scoped Classical
open Finset

variable {α : Type} [LinearOrder α] {m : ℕ}

-- 截断到共同树枝后，第三个坐标是节点深度。
structure Menu (p q s t : Fin m → Fin 3 → α) : Prop where
  p_self : ∀ i, p i ≤ s i
  q_self : ∀ i, q i ≤ s i
  p_out : ∀ i j, i ≠ j → ¬ p j ≤ s i
  p_all : ∀ i j, p j ≤ t i
  q_all : ∀ i, q i ≤ t i
  q_out : ∀ i j, i ≠ j → ¬ q j ≤ t i

lemma majority (H : Fin 3 → Prop) :
    (∃ k, ∀ j, H j → j = k) ∨ (∃ k, ∀ j, ¬ H j → j = k) := by
  by_cases a : H 0 <;> by_cases b : H 1 <;> by_cases c : H 2
  · exact .inr ⟨0, by intro j; fin_cases j <;> simp_all⟩
  · exact .inr ⟨2, by intro j; fin_cases j <;> simp_all⟩
  · exact .inr ⟨1, by intro j; fin_cases j <;> simp_all⟩
  · exact .inl ⟨0, by intro j; fin_cases j <;> simp_all⟩
  · exact .inr ⟨0, by intro j; fin_cases j <;> simp_all⟩
  · exact .inl ⟨1, by intro j; fin_cases j <;> simp_all⟩
  · exact .inl ⟨2, by intro j; fin_cases j <;> simp_all⟩
  · exact .inl ⟨0, by intro j; fin_cases j <;> simp_all⟩

variable {p q s t : Fin m → Fin 3 → α}

lemma Menu.witness (h : Menu p q s t) (i : Fin m) :
    ∃ a : Bool × Fin 3, ∀ j, i ≠ j →
      if a.1 then q j a.2 < q i a.2 else p i a.2 < p j a.2 := by
  rcases majority (fun k => ∀ l, p l k ≤ s i k) with ⟨k,hk⟩|⟨k,hk⟩
  · refine ⟨(true,k),fun j e => ?_⟩
    have f := h.q_out j i (Ne.symm e)
    change ¬ ∀ l, q i l ≤ t j l at f
    obtain ⟨l,hl⟩ := not_forall.mp f
    have E := hk l fun b => (h.p_all j b l).trans
      ((lt_of_not_ge hl).le.trans (h.q_self i l))
    subst l
    exact lt_of_le_of_lt (h.q_all j k) (lt_of_not_ge hl)
  refine ⟨(false,k),fun j e => ?_⟩
  have f := h.p_out i j e
  change ¬ ∀ l, p j l ≤ s i l at f
  obtain ⟨l,hl⟩ := not_forall.mp f
  have E := hk l (fun r => hl (r j))
  subst l
  exact lt_of_le_of_lt (h.p_self i k) (lt_of_not_ge hl)

theorem six (h : Menu p q s t) : m ≤ 6 := by
  choose a ha using h.witness
  have inj : Function.Injective a := by
    intro i j e
    by_contra f
    have u := ha i j f
    have v := ha j i (Ne.symm f)
    rw [e] at u
    split at u <;> rename_i b <;> simp only [b,↓reduceIte] at v <;> exact lt_asymm u v
  have z := Fintype.card_le_of_injective _ inj
  simpa using z

end
end EpsNets3D.Transversals.Orthants
