module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

abbrev Act (I : Type) := Finset I → ℝ
abbrev Exp (I : Type) := Act I →ₗ[ℝ] ℝ

def X (S : Finset I) : Act I := fun T => if S ⊆ T then 1 else 0
def bit (i : I) := X {i}
def cost : Act I := fun T => T.card

variable {f g : Act I} {E : Exp I}

@[simp] theorem X_empty : X (∅:Finset I) = 1 := by ext;simp [X]
@[simp] theorem bit_apply (i : I) (T : Finset I) :
    bit i T = if i ∈ T then 1 else 0 := by simp [bit,X]

theorem X_mul (S T : Finset I) : X S * X T = X (S ∪ T) := by
  ext V
  simp [X,union_subset_iff,mul_ite]
  split_ifs <;> simp_all

@[simp] theorem X_idem (S : Finset I) : X S ^ 2 = X S := by rw [sq,X_mul,union_idempotent]
@[simp] theorem bit_idem (i : I) : bit i ^ 2 = bit i := X_idem _

theorem X_bit_of_mem (e : i ∈ S) : X S * bit i = X S := by
  rw [bit,X_mul,union_eq_left.mpr (singleton_subset_iff.mpr e)]

theorem X_bit (i : I) (S : Finset I) : X S * bit i = X (insert i S) := by
  rw [bit,X_mul,union_comm,singleton_union]

theorem cost_sum [Fintype I] : (cost : Act I) = ∑ i : I,bit i := by
  ext S
  simp [cost]

/-- 布尔商环中的总次数。乘法按点值计算，自动实现 x_i²=x_i。 -/
inductive Low (d : ℕ) : Act I → Prop
  | monoX (S : Finset I) (h : S.card ≤ d) : Low d (X S)
  | add {f g : Act I} (hf : Low d f) (hg : Low d g) : Low d (f+g)
  | smul (r : ℝ) {f : Act I} (hf : Low d f) : Low d (r • f)

theorem Low.one (d : ℕ) : Low d (1:Act I) := by
  rw [←X_empty]
  exact .monoX _ (by simp)

theorem Low.const (r : ℝ) (d : ℕ) : Low d (fun _ : Finset I => r) := by
  simpa [show r • (1:Act I) = fun _ => r from by ext;simp] using Low.smul r (Low.one (I:=I) d)

theorem Low.zero (d : ℕ) : Low d (0:Act I) := by simpa using Low.smul 0 (Low.one (I:=I) d)

theorem Low.raise (h : Low k f) (l : k ≤ d) : Low d f := by
  induction h with
  | monoX S e => exact .monoX _ (e.trans l)
  | add _ _ a b => exact a.add b
  | smul r _ a => exact .smul r a

theorem Low.neg (h : Low d f) : Low d (-f) := by simpa using Low.smul (-1) h
theorem Low.sub (h : Low d f) (e : Low d g) : Low d (f-g) := by
  rw [sub_eq_add_neg];exact h.add e.neg

theorem Low.sum {p : J → Act I} {A : Finset J} (h : ∀ j ∈ A, Low d (p j)) :
    Low d (∑ j ∈ A,p j) := by
  induction A using Finset.induction_on with
  | empty => simp only [sum_empty];exact .zero d
  | @insert j A k ih =>
    rw [sum_insert k]
    exact (h _ (mem_insert_self ..)).add (ih fun i e => h i (mem_insert_of_mem e))

theorem Low.mulX (h : Low k f) (e : S.card ≤ d) : Low (d+k) (X S*f) := by
  induction h with
  | monoX T a =>
    rw [X_mul]
    exact .monoX _ ((card_union_le ..).trans (Nat.add_le_add e a))
  | add _ _ a b => rw [mul_add];exact a.add b
  | smul r _ a => rw [mul_smul_comm];exact .smul r a

theorem Low.mul (h : Low d f) (e : Low k g) : Low (d+k) (f*g) := by
  induction h with
  | monoX _ a => exact e.mulX a
  | add _ _ a b => rw [add_mul];exact a.add b
  | smul r _ a => rw [smul_mul_assoc];exact .smul r a

theorem Low.sq (h : Low d f) : Low (d+d) (f^2) := by rw [pow_two];exact h.mul h

theorem Low.prod {p : J → Act I} {A : Finset J} (h : ∀ j ∈ A, Low 1 (p j)) :
    Low A.card (∏ j ∈ A,p j) := by
  induction A using Finset.induction_on with
  | empty => rw [prod_empty];exact .one _
  | @insert j A k ih =>
    rw [prod_insert k,card_insert_of_notMem k,add_comm A.card]
    exact (h _ (mem_insert_self ..)).mul (ih fun i e => h i (mem_insert_of_mem e))

theorem Low.bit (i : I) : Low 1 (Rank.bit i) := .monoX _ (by simp)
theorem Low.cost [Fintype I] : Low 1 (Rank.cost : Act I) := by
  rw [cost_sum];exact .sum fun i _ => .bit i

end
end EpsNets3D.Transversals.Rank
