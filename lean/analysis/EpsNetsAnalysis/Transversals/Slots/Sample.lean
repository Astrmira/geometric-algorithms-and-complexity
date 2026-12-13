module

public import EpsNetsAnalysis.Transversals.Slots.Pull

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

variable {D M : ℕ} {A : Finset ℕ} {q : ℕ → ℕ}

variable (L : Slots R m M D) (e : Checkpoints m D A q)

def Slots.sample (L : Slots R m M D) (A : Finset ℕ) (q : ℕ → ℕ) : Exp I :=
  mix (point ∅) A (fun i => L.row (q i)) (fee D A q)

include e

theorem Slots.law : Law (L.sample A q) :=
  mix_law (show Law (point (∅ : Finset I)) from ⟨rfl,fun a => a _⟩)
    (fun i u => L.row_law (e.fit i u)) e.fee_pos

theorem Slots.localizes (j : J) : Local (L.sample A q) A.card (demand (req R j)) := by
  intro f d h k
  rw [sample,mix_apply,point_eval,Pi.mul_apply,Pi.pow_apply,demand_apply,
    inter_empty,card_empty,Nat.cast_zero,zero_sub,neg_one_mul]
  apply div_nonneg _ (mass_pos e.fee_pos).le
  apply neg_le_iff_add_nonneg'.mp
  rw [neg_neg]
  have u := signed_sq (r:=fun _ => 1) A (coeff A q 0)
    (fun i => L.row (q i) f) (fun _ _ => zero_lt_one)
  simp only [mul_one,div_one,←L.at_zero e h k] at u
  refine u.trans ?_
  rw [mul_sum]
  refine sum_le_sum fun i v => ?_
  have g := mul_le_mul_of_nonneg_left
    (L.row_gain (e.fit i v) (show 1 ≤ D*q i from le_trans (by decide : 1 ≤ 2)
      (e.big.trans (Nat.le_mul_of_pos_right _ (e.pos i v)))) f j) (e.fee_pos i v)
  apply le_trans _ g
  rw [←mul_assoc (fee ..),fee,div_mul_cancel₀ _ (e.den v).ne',mul_assoc]
  exact le_rfl

theorem Slots.pseudo (b : 2*A.card < D*m) (c : Bool) : Relax R A.card c (L.sample A q) :=
  (L.law e).relax (L.localizes e) (fun j => b.trans_le (L.width j)) c

theorem Slots.expected :
    L.sample A q cost = ((M:ℝ)/D)*fraction D A q := by
  rw [sample,mix_apply,point_eval,cost,card_empty,Nat.cast_zero,zero_add,←e.expected,
    ←mul_div_assoc,mul_sum]
  congr 1
  apply sum_congr rfl
  intro i g
  have h : (D:ℝ) ≠ 0 := by have := e.big;exact_mod_cast (by omega : D ≠ 0)
  rw [L.row_cost (e.fit i g)]
  field_simp

theorem Slots.small :
    L.sample A q cost ≤ ((M:ℝ)/D)*totalL A q ^ 2 := by
  rw [L.expected e]
  exact mul_le_mul_of_nonneg_left e.max (by positivity)

end
end EpsNets3D.Transversals.Rank
