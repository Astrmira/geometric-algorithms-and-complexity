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

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

def val (I : Type) (P : Polynomial ℝ) : Act I := fun T => P.eval (T.card:ℝ)

omit [Fintype I] in
theorem val_add (I : Type) (P Q : Polynomial ℝ) : val I (P+Q) = val I P+val I Q :=
  funext fun _ => eval_add

omit [Fintype I] in
theorem val_sub (I : Type) (P Q : Polynomial ℝ) : val I (P-Q) = val I P-val I Q :=
  funext fun _ => eval_sub ..

omit [Fintype I] in
theorem val_mul (I : Type) (P Q : Polynomial ℝ) : val I (P*Q) = val I P*val I Q :=
  funext fun _ => eval_mul

omit [Fintype I] in
theorem val_C (I : Type) (x : ℝ) : val I (C x) = fun _ => x := funext fun _ => eval_C

omit [Fintype I] in
theorem val_X (I : Type) : val I Polynomial.X = cost := funext fun _ => eval_X

omit [Fintype I] in
theorem val_pow (I : Type) (P : Polynomial ℝ) (k : ℕ) : val I (P^k) = (val I P)^k :=
  funext fun _ => eval_pow ..

omit [Fintype I] in
theorem val_sum (I : Type) (A : Finset J) (p : J → Polynomial ℝ) :
    val I (∑ i ∈ A,p i) = ∑ i ∈ A,val I (p i) := by
  ext S
  simp [val,eval_finsetSum]

omit [Fintype I] in
theorem Low.pow (h : Low 1 f) (m : ℕ) : Low m (f^m) := by
  induction m with
  | zero => rw [pow_zero];exact .one _
  | succ m ih => rw [pow_succ];exact ih.mul h

theorem val_low (h : P.natDegree ≤ d) : Low d (val I P) := by
  rw [P.as_sum_range_C_mul_X_pow]
  rw [val_sum]
  apply Low.sum
  intro i u
  have e := mem_range.mp u
  rw [val_mul,val_C,val_pow,val_X]
  exact ((Low.const _ 0).mul (Low.cost.pow i)).raise (by omega)

end
end EpsNets3D.Transversals.Rank
