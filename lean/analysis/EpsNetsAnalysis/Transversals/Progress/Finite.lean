module

public import EpsNetsAnalysis.Transversals.Navigation.Core
public import Mathlib.Analysis.SpecialFunctions.Pow.Real

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
noncomputable section
open Finset Real

variable {I : Type} [Fintype I] [Nonempty I]

def entropy (p : I → ℝ) : ℝ := ∑ i, p i * log (Fintype.card I * p i)

-- 局部比较允许 p=0，因而空格不产生对数除零的前提。
theorem relative {p a : I → ℝ} (np : ∀ i, 0 ≤ p i)
    (total : ∑ i, p i = 1) (na : ∀ i, 0 < a i) :
    (∑ i, p i * log (a i)) - entropy p ≤ log ((∑ i,a i)/Fintype.card I) := by
  let s := ∑ i, a i
  let n := (Fintype.card I : ℝ)
  have ps : 0 < s := sum_pos (fun i _ => na i) univ_nonempty
  have pn : 0 < n := by unfold n; positivity
  have local_bound (i : I) :
      p i * log (a i) - p i * log (n*p i) - p i * log (s/n) ≤ a i / s - p i := by
    rcases (np i).eq_or_lt with z|pos
    · rw [←z]
      simp [le_of_lt (div_pos (na i) ps)]
    have h := mul_le_mul_of_nonneg_left (log_le_sub_one_of_pos
      (div_pos (na i) (mul_pos ps pos))) pos.le
    rw [log_div (na i).ne' (mul_pos ps pos).ne',log_mul ps.ne' pos.ne',
      mul_sub, mul_sub, mul_one] at h
    have q : p i * (a i / (s * p i)) = a i / s := by field_simp
    rw [q] at h
    rw [log_mul pn.ne' pos.ne',log_div ps.ne' pn.ne']
    linarith only [h]
  have h := sum_le_sum (s:=univ) (fun i _ => local_bound i)
  rw [sum_sub_distrib, sum_sub_distrib, ← sum_mul, total, one_mul,
      sum_sub_distrib, ← sum_div, total, show (∑ i, a i) = s from rfl, div_self ps.ne',
      sub_self, sub_nonpos] at h
  exact h

theorem interval {p : I → ℝ} (np : ∀ i, 0 ≤ p i) (total : ∑ i, p i = 1) :
    0 ≤ entropy p ∧ entropy p ≤ log (Fintype.card I) := by
  have pn : 0 < (Fintype.card I : ℝ) := by positivity
  constructor
  · have h := relative (a:=fun _ => 1) np total (fun i => one_pos)
    simpa [div_self pn.ne'] using h
  · calc
      entropy p ≤ ∑ i, p i * log (Fintype.card I) := by
        refine sum_le_sum fun i _ => ?_
        rcases (np i).eq_or_lt with z|pos
        · simp [←z]
        have hi : p i ≤ 1 := (single_le_sum (fun j _ => np j) (mem_univ i)).trans_eq total
        exact mul_le_mul_of_nonneg_left
          (log_le_log (mul_pos pn pos) (mul_le_of_le_one_right pn.le hi)) pos.le
      _ = _ := by rw [← sum_mul,total,one_mul]

/-- 把最大局部抽样率的矩估计换成全局取样费用。 -/
theorem cost {p M : I → ℝ} {b C : ℝ}
    (np : ∀ i, 0 ≤ p i) (total : ∑ i,p i = 1)
    (pm : ∀ i, 0 < M i) (pb : 0 < b)
    (moment : (∑ i,M i ^ b)/(Fintype.card I : ℝ) ≤ C) :
    ∑ i,p i * (1 + log (M i)) ≤ 1 + (entropy p + log C)/b := by
  have pos (i) := rpow_pos_of_pos (pm i) b
  have n := relative np total pos
  have r : 0 < (∑ i,M i ^ b)/(Fintype.card I : ℝ) :=
    div_pos (sum_pos (fun i _ => pos i) univ_nonempty) (by positivity)
  have h := n.trans (log_le_log r moment)
  have rewriteSum : (∑ i,p i * log (M i ^ b)) = (∑ i, p i * log (M i))*b := by
    rw [sum_mul]
    exact sum_congr rfl fun i _ => by rw [log_rpow (pm i)]; ring
  rw [rewriteSum] at h
  simp only [mul_add, mul_one, sum_add_distrib,total]
  exact add_le_add_right ((le_div_iff₀ pb).mpr (by linarith only [h])) _

end
end EpsNets3D.Transversals.GridEntropy
