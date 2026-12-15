module

public import EpsNetsAnalysis.Transversals.Proof17.Payments

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

theorem decreasing {a b c : ℝ} (h : a ≤ b) (t : 1 ≤ a+c) :
    (b+c)*exp (-b) ≤ (a+c)*exp (-a) := by
  rw [show -a = (b-a) + (-b) by ring,exp_add,← mul_assoc]
  apply mul_le_mul_of_nonneg_right _ (exp_pos _).le
  have p := mul_le_mul_of_nonneg_left (add_one_le_exp (b-a))
    (show 0 ≤ a+c by linarith)
  nlinarith only [p,mul_nonneg (sub_nonneg.mpr h) (sub_nonneg.mpr t)]

theorem taylor {x y : ℝ} (n : ℕ) (h : 0 ≤ x) (d : 0 ≤ y)
    (a : 1 ≤ y * (∑ i ∈ range n, x^i / (i.factorial:ℝ))) : exp (-x) ≤ y := by
  rw [exp_neg,inv_le_iff_one_le_mul₀ (exp_pos _)]
  exact a.trans (mul_le_mul_of_nonneg_left (sum_le_exp_of_nonneg h n) d)

set_option maxHeartbeats 600000 in
theorem first_exp : exp (-(487/100)) ≤ 7674/1000000 := by
  apply taylor 16 (by norm_num) (by norm_num)
  norm_num [sum_range_succ,Nat.factorial]

set_option maxHeartbeats 600000 in
theorem later_exp : exp (-(497/100)) ≤ 6944/1000000 := by
  apply taylor 16 (by norm_num) (by norm_num)
  norm_num [sum_range_succ,Nat.factorial]

set_option maxHeartbeats 600000 in
theorem five_exp : exp (-(15:ℝ)) ≤ 1/1000000 := by
  apply taylor 16 (by norm_num) (by norm_num)
  norm_num [sum_range_succ,Nat.factorial]

theorem weak_exp (h : 15 ≤ s) : exp (-s)*(s+2) ≤ 17/1000000 := by
  rw [mul_comm]
  have e := decreasing (c:=2) h (by norm_num)
  linarith only [five_exp,e]

end
end EpsNets3D.Transversals.Records.Large
