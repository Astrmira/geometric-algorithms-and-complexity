module

public import EpsNetsAnalysis.Transversals.Rank.Threshold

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

structure Checkpoints (m D : ℕ) (A : Finset ℕ) (q : ℕ → ℕ) : Prop where
  active : A.Nonempty
  big : 2 ≤ D
  pos : ∀ i ∈ A,0 < q i
  fit : ∀ i ∈ A,q i ≤ m
  dist : Set.InjOn q A

def totalL (A : Finset ℕ) (q : ℕ → ℕ) := ∑ i ∈ A,|coeff A q 0 i|

def fee (D : ℕ) (A : Finset ℕ) (q : ℕ → ℕ) (i : ℕ) :=
  totalL A q * |coeff A q 0 i| / ((D:ℝ)*q i-1)

def fraction (D : ℕ) (A : Finset ℕ) (q : ℕ → ℕ) :=
  1+((totalL A q)^2-1)/(1+∑ i ∈ A,fee D A q i)

variable (e : Checkpoints m D A q)

include e

theorem Checkpoints.unit : 1 ≤ totalL A q := by
  simpa [unit_coeff e.dist e.active,totalL] using abs_sum_le_sum_abs (coeff A q 0) A

theorem Checkpoints.den {i : ℕ} (g : i ∈ A) : 0 < (D:ℝ)*q i-1 := by
  have u := e.big.trans (Nat.le_mul_of_pos_right _ (e.pos i g))
  exact sub_pos.mpr (by exact_mod_cast show 1 < D*q i from u)

theorem Checkpoints.fee_pos (i : ℕ) (g : i ∈ A) : 0 ≤ fee D A q i :=
  div_nonneg (mul_nonneg (zero_le_one.trans e.unit) (abs_nonneg _)) (e.den g).le

theorem Checkpoints.max : fraction D A q ≤ totalL A q^2 := by
  have l : 1 ≤ 1+∑ i ∈ A,fee D A q i := le_add_of_nonneg_right (sum_nonneg e.fee_pos)
  have h : 0 ≤ (totalL A q)^2-1 := by nlinarith [e.unit]
  unfold fraction
  linarith [div_le_self h l]

theorem Checkpoints.expected :
    (∑ i ∈ A,fee D A q i*((D:ℝ)*q i))/(1+∑ i ∈ A,fee D A q i) = fraction D A q := by
  have h : (∑ i ∈ A,fee D A q i*((D:ℝ)*q i)) = totalL A q ^ 2 + ∑ i ∈ A,fee D A q i := by
    rw [sq]
    nth_rw 2 [totalL]
    rw [mul_sum,←sum_add_distrib]
    apply sum_congr rfl
    intro i v
    have z := div_mul_cancel₀ (totalL A q * |coeff A q 0 i|) (e.den v).ne'
    unfold fee
    linarith
  have t := mass_pos e.fee_pos
  rw [h,fraction]
  field_simp
  ring

end
end EpsNets3D.Transversals.Rank
