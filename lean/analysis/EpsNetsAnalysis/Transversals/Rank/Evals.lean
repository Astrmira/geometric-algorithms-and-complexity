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

/-- 在候选子集上直接给出线性泛函，可带有符号。 -/
def evals (A : Finset (Finset I)) (w : Finset I → ℝ) : Exp I where
  toFun := fun f => ∑ S ∈ A,w S * f S
  map_add' := by intros; simp [mul_add,sum_add_distrib]
  map_smul' := by
    intro r f
    simp [mul_sum,mul_left_comm]

theorem evals_apply (A : Finset (Finset I)) (w : Finset I → ℝ) (f : Act I) :
    evals A w f = ∑ S ∈ A,w S * f S := rfl

theorem on_layer (A : Finset I) (w : Finset I → ℝ) (l : k ≤ S.card) :
    evals (A.powersetCard k) w (X S) =
      if S ⊆ A ∧ S.card=k then w S else 0 := by
  rw [evals_apply]
  by_cases g : S ⊆ A ∧ S.card=k
  · rw [ite_eq_left g,sum_eq_single_of_mem _ (mem_powersetCard.mpr g)]
    · simp [X]
    intro T t y
    have h : ¬ S ⊆ T := by
      intro b
      exact y (eq_of_subset_of_card_le b ((mem_powersetCard.mp t).2.le.trans l)).symm
    simp [X,h]
  rw [ite_eq_right g]
  apply sum_eq_zero
  intro T t
  obtain ⟨a,e⟩ := mem_powersetCard.mp t
  have v : ¬ S ⊆ T := by
    intro c
    exact g ⟨c.trans a,le_antisymm ((card_le_card c).trans e.le) l⟩
  simp [X,v]

end
end EpsNets3D.Transversals.Rank
