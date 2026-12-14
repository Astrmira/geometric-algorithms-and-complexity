module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.Splits
open Finset
open scoped Classical

-- 输入是任意条件目标，允许并列最优。列的固定得分已计入目标。
variable {D E X : Type} {score : D → E → ℕ} {top : ℕ}

def Represents (score : D → E → ℕ) (top : ℕ) (rows : Finset D) : Prop :=
  ∀ e, (∃ d, score d e = top) →
    ∃ d ∈ rows, ∀ d', score d' e ≤ score d e

/-- 两边可读同一签名时，只保留能延伸成全局最优的列也需要足够多的行。 -/
theorem separate [Fintype X] (left : D → X) (right : E → X)
    (upper : ∀ d e, score d e ≤ top)
    (agree : ∀ d e, score d e = top → left d = right e)
    (onto : ∀ x, ∃ d e, score d e = top ∧ left d = x) :
    (∃ A : X → D, ∃ B : X → E, ∀ i j, score (A i) (B j) = top ↔ i = j) ∧
    (∀ rows, Represents score top rows → Fintype.card X ≤ rows.card) := by
  choose A B att val using onto
  have readB (i : X) : right (B i) = i := (agree _ _ (att i)).symm.trans (val i)
  constructor
  · refine ⟨A,B,?_⟩
    intro i j
    constructor
    · intro h
      exact (val i).symm.trans ((agree _ _ h).trans (readB j))
    · rintro rfl
      exact att i
  · intro rows h
    have all : (univ : Finset X) ⊆ rows.image left := by
      intro i _
      obtain ⟨d,hd,good⟩ := h (B i) ⟨A i, att i⟩
      have eq := le_antisymm (upper d (B i)) ((att i).ge.trans (good (A i)))
      exact mem_image.mpr ⟨d,hd,(agree _ _ eq).trans (readB i)⟩
    exact (card_univ.symm.le.trans (card_le_card all)).trans card_image_le

-- 公式归约的计数链。M 是子句数，n 是三正则源图的顶点数。
theorem formula_rows {n M t a k r : ℕ} (size : M = 6*n)
    (seen : n ≤ 20*t) (assigned : 2*t ≤ 5*a+2*k)
    (expansion : a ≤ 16*k) (matching : k ≤ 5*r)
    (left : D → (Fin r → Bool)) (right : E → (Fin r → Bool))
    (upper : ∀ d e, score d e ≤ top)
    (agree : ∀ d e, score d e = top → left d = right e)
    (onto : ∀ x, ∃ d e, score d e = top ∧ left d = x)
    (rows : Finset D) (cover : Represents score top rows) :
    2 ^ ((M + 24599) / 24600) ≤ rows.card := by
  have bound := (separate left right upper agree onto).2 rows cover
  rw [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin] at bound
  exact le_trans (Nat.pow_le_pow_right (by decide : 0 < 2) (by omega :
    (M + 24599) / 24600 ≤ r)) bound

end EpsNets3D.Transversals.Splits
