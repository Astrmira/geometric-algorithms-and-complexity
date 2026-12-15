module

public import EpsNetsAnalysis.Transversals.Priority.Last
public import Mathlib.Algebra.BigOperators.Intervals

@[expose] public section

namespace EpsNets3D.Transversals.Pools
noncomputable section
open scoped Classical
open Finset

variable {A S : ℕ → ℕ} {i n l r b j : ℕ}

-- 至 i 之前的激活数加从 i 开始的跳过数。范围用半开区间。
def clock (A S : ℕ → ℕ) (n i : ℕ) :=
  (∑ k ∈ range i, A k) + ((∑ k ∈ range n, S k) - ∑ k ∈ range i, S k)

theorem mono (h : i ≤ n) (A : ℕ → ℕ) :
    (∑ k ∈ range i, A k) ≤ ∑ k ∈ range n, A k :=
  sum_le_sum_of_subset_of_nonneg (range_mono h) (fun _ _ _ => Nat.zero_le _)

theorem step (h : i < n) (A S : ℕ → ℕ) :
    clock A S n (i+1) + S i = clock A S n i + A i := by
  have f := mono (show i+1 ≤ n from h) S
  rw [sum_range_succ] at f
  unfold clock
  rw [sum_range_succ,sum_range_succ]
  omega

theorem rise (a : l ≤ r) (h : r ≤ n) (A S : ℕ → ℕ)
    (f : b + (∑ k ∈ Ico l r, S k) ≤ ∑ k ∈ Ico l r, A k) :
    clock A S n l + b ≤ clock A S n r := by
  have u := sum_range_add_sum_Ico A a
  have v := sum_range_add_sum_Ico S a
  have g := mono h S
  unfold clock
  omega

theorem next (k : ℕ) (j : Fin b) :
    ∃ z : ℕ, k < z ∧ z ≤ k+b ∧ z%b = j.val := by
  have e := Nat.div_add_mod k b
  have h := Nat.mod_lt k (Nat.zero_lt_of_lt j.isLt)
  by_cases a : k%b < j.val
  · refine ⟨j.val + b*(k/b),by omega,by omega,?_⟩
    rw [Nat.add_mul_mod_self_left,Nat.mod_eq_of_lt j.isLt]
  refine ⟨j.val + b*(k/b+1),?_,?_,?_⟩
  · rw [Nat.mul_add,mul_one]; omega
  · rw [Nat.mul_add,mul_one]; omega
  rw [Nat.add_mul_mod_self_left,Nat.mod_eq_of_lt j.isLt]

theorem crossing (le : l ≤ r) (e : r ≤ n) (f : ∀ k < n, A k ≤ 1)
    (x : clock A S n l < j) (y : j ≤ clock A S n r) :
    ∃ i ∈ Ico l r, A i = 1 ∧ S i = 0 ∧ clock A S n (i+1) = j := by
  induction r with
  | zero => have t : l = 0 := by omega
            subst l
            omega
  | succ r ih =>
    by_cases t : j ≤ clock A S n r
    · obtain ⟨i,h,u⟩ := ih (by
        by_contra! s
        have : l=r+1 := by omega
        subst l
        omega)
        (by omega) t
      exact ⟨i,mem_Ico.mpr ⟨(mem_Ico.mp h).1,Nat.lt_succ_of_lt (mem_Ico.mp h).2⟩,u⟩
    have h := step (show r < n from e) A S
    have g := f r e
    refine ⟨r,mem_Ico.mpr ⟨?_,by omega⟩,by omega,by omega,by omega⟩
    by_contra! u
    have : l = r + 1 := by omega
    subst l
    omega

theorem lattice (le : l ≤ r) (e : r ≤ n) (f : ∀ k < n, A k ≤ 1)
    (h : b + (∑ k ∈ Ico l r, S k) ≤ ∑ k ∈ Ico l r, A k) (u : Fin b) :
    ∃ i ∈ Ico l r, A i = 1 ∧ S i = 0 ∧ clock A S n (i+1)%b = u.val := by
  obtain ⟨k,m,z,d⟩ := next (clock A S n l) u
  obtain ⟨i,w,p,q,t⟩ := crossing le e f m (z.trans (rise le e A S h))
  exact ⟨i,w,p,q,by rw [t,d]⟩

end
end EpsNets3D.Transversals.Pools
