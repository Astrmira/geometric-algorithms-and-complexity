module

public import EpsNetsAnalysis.Transversals.Remaining.DrawCost
public import EpsNetsAnalysis.Transversals.Progress.Finite

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {P Q : Law I} {c : ℝ}

def Dominates (P Q : Law I) (c : ℝ) := 0 ≤ c ∧ ∀ i, c*Q.mass i ≤ P.mass i

theorem frac (h : Dominates P Q c) : c ≤ 1 := by
  have a := sum_le_sum (s:=univ) fun i _ => h.2 i
  rwa [← mul_sum,Q.total,P.total,mul_one] at a

-- 只要求逐点支配，故不必在不同任务之间选择相互独立的保留位。
theorem mixture (h : Dominates P Q c) (f : I → ℝ) (b : ℝ) (u : ∀ i, f i ≤ b) :
    P.avg f ≤ (1-c)*b + c*Q.avg f := by
  have a : c*Q.avg (fun i => b-f i) ≤ P.avg (fun i => b-f i) := by
    rw [Law.avg,Law.avg,mul_sum]
    apply sum_le_sum
    intro i _
    rw [← mul_assoc]
    exact mul_le_mul_of_nonneg_right (h.2 i) (sub_nonneg.mpr (u i))
  rw [Law.avg_sub,Law.avg_sub,Q.avg_const,P.avg_const] at a
  linarith

theorem mix_exp (hc : 0 ≤ c) (r b : ℕ) :
    (1-c)*exp (b+1-(r:ℝ)*c/2) + c*exp (b-(r:ℝ)*c/2) ≤
      exp (b+1-((r:ℝ)+1)*c/2) := by
  let u := (b:ℝ)+1-(r:ℝ)*c/2
  have z : 2*exp (b-(r:ℝ)*c/2) ≤ exp u := by
    rw [show u = 1+((b:ℝ)-(r:ℝ)*c/2) by unfold u; ring,exp_add]
    exact mul_le_mul_of_nonneg_right (by linarith [add_one_le_exp (1:ℝ)]) (exp_pos _).le
  have a := mul_le_mul_of_nonneg_left (add_one_le_exp (-c/2)) (exp_pos u).le
  rw [← exp_add,show u+ -c/2 = b+1-((r:ℝ)+1)*c/2 by unfold u; ring] at a
  unfold u at *
  linarith only [a,mul_le_mul_of_nonneg_left z hc]

theorem compare_draws (h : Dominates P Q c) (H : Finset (Finset I)) (r b : ℕ) (S : Finset I) :
    risk H P S r ≤ risk H Q S b + exp ((b:ℝ)-r*c/2) := by
  induction r generalizing S b with
  | zero =>
    rw [first,Nat.cast_zero,zero_mul,zero_div,sub_zero]
    have a : penalty H S ≤ 1 := by unfold penalty;split <;> norm_num
    linarith [(risk_bounds H Q S b).1,add_one_le_exp (b:ℝ),Nat.cast_nonneg (α:=ℝ) b]
  | succ r ih =>
    cases b with
    | zero =>
      rw [first]
      exact (risk_bounds H P S _).2.trans (le_add_of_nonneg_right (exp_pos _).le)
    | succ b =>
      rw [risk_succ H P]
      apply (mixture h _ (risk H P S r) (fun i => mono_risk H P (subset_insert i S) _)).trans
      have a := Q.avg_le (fun i => ih b (insert i S))
      rw [Q.avg_add,Q.avg_const,← risk_succ] at a
      apply (add_le_add (mul_le_mul_of_nonneg_left (ih (b+1) S) (sub_nonneg.mpr (frac h)))
        (mul_le_mul_of_nonneg_left a h.1)).trans
      push_cast
      linarith only [mix_exp h.1 r b]

end
end EpsNets3D.Transversals.GridEntropy
