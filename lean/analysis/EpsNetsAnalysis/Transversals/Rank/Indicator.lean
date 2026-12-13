module

public import EpsNetsAnalysis.Transversals.Rank.Model

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

theorem indicator (a : S.card ≤ B) :
    ∃ p : Act I,Low B p ∧ ∀ T : Finset I,T.card ≤ B → p T = if T=S then 1 else 0 := by
  induction B with
  | zero =>
    have u : S=∅ := card_eq_zero.mp (by omega)
    refine ⟨1,.one _,fun T k => ?_⟩
    simp [u,card_eq_zero.mp (show T.card=0 by omega)]
  | succ B ih =>
    by_cases t : S.card ≤ B
    · obtain ⟨p,g,l⟩ := ih t
      let c : ℝ := ((B:ℝ)+1-S.card)⁻¹
      have z : 0 < (B:ℝ)+1-S.card := by
        have : (S.card:ℝ) ≤ B := by exact_mod_cast t
        linarith
      refine ⟨c • (p * budget I (B+1)),.smul c (g.mul (Low.budget _)),fun T k => ?_⟩
      simp only [Pi.smul_apply,smul_eq_mul,Pi.mul_apply,budget_apply,Nat.cast_add,Nat.cast_one]
      by_cases v : T.card ≤ B
      · rw [l _ v]
        split
        next w => subst T;rw [one_mul,inv_mul_cancel₀ z.ne']
        rw [zero_mul,mul_zero]
      have j : T.card = B+1 := by omega
      have f : T ≠ S := by rintro rfl;omega
      simp [j,f]
    refine ⟨X S,.monoX S a,fun T k => ?_⟩
    have v : S ⊆ T ↔ T=S := ⟨fun s => (eq_of_subset_of_card_le s (by omega)).symm,
      fun e => by rw [e]⟩
    simp [X,v]

end
end EpsNets3D.Transversals.Rank
