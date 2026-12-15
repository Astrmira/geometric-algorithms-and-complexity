module

public import EpsNetsAnalysis.Transversals.Proof19.Hamming

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}

/-- 用所有等价类的指示向量作分解；未用的标签贡献零。 -/
theorem sum_squares {A B : Type} [Fintype A] [Fintype B] (label : A → B) (x : A → ℝ) :
    0 ≤ ∑ a, x a * ∑ b, x b * (if label a = label b then 1 else 0) := by
  let y (j : B) (a : A) := if label a = j then x a else 0
  have h (a b : A) :
      ∑ j, y j a * y j b = x a * (x b * (if label a = label b then 1 else 0)) := by
    rw [sum_eq_single_of_mem (label a) (mem_univ _)]
    · by_cases v : label a = label b <;> simp [y,v,Ne.symm]
    intro j _ t
    simp [y,Ne.symm t]
  calc
    0 ≤ ∑ j, (∑ a, y j a)^2 := sum_nonneg fun _ _ => sq_nonneg _
    _ = ∑ a, ∑ b, ∑ j, y j a * y j b := by
      simp_rw [sq,sum_mul,mul_sum]
      rw [sum_comm]
      exact sum_congr rfl fun _ _ => sum_comm
    _ = _ := by simp only [h,mul_sum]

theorem squares (h : Low t f) {B : Type} [Fintype B] (label : (I → F) → B)
    (p : ∀ a b, wt a ≤ t → wt b ≤ t →
        D (a-b) = if label a = label b then 1 else 0) : 0 ≤ eval D (f^2) := by
  rw [sq,eval_pair,eval_sum]
  refine (sum_squares label (coeff f)).trans_eq ?_
  apply sum_congr rfl
  intro a _
  by_cases u : wt a ≤ t
  · rw [eval_sum]
    apply congrArg (coeff f a * ·)
    apply sum_congr rfl
    intro b _
    by_cases r : wt b ≤ t
    · rw [p a b u r]
    rw [heavy h (lt_of_not_ge r),zero_mul,zero_mul]
  rw [heavy h (lt_of_not_ge u),zero_mul,zero_mul]

end
end EpsNets3D.Transversals.Hard.Code
