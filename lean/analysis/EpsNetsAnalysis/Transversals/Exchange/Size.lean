module

public import Mathlib.Analysis.SpecialFunctions.Pow.Real
public import EpsNetsAnalysis.Transversals.Exchange.Keys

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {B : ℝ} {N : ℕ}

def factor (B : ℝ) := 8*(B+2)

theorem factor_lb (h : 2 ≤ B) : 1 ≤ factor B := by
  unfold factor
  linarith only [h]

theorem log_relation (a : 0 < log (N:ℝ)) (e : log (log N)=8*t) :
    log N=(exp t)^8 := by
  rw [←exp_nat_mul,show ((8:ℕ):ℝ)=8 by norm_num,←e,exp_log a]

theorem size_choice (h : 2 ≤ B) (l : 0 < log (N:ℝ)) (e : log (log N)=8*t)
    (a : 1 ≤ t) (b : 65536 ≤ exp t) :
    ∃ H, (∃ i : ℕ,H=2^i) ∧ Scale H t ∧ log H ≤ factor B*t ∧
      16384*(log N)^B < H := by
  have tp : 0 < t := by linarith
  have bp : 0 < B := by linarith
  have w : 1 ≤ exp (8*t*(B+1)) := one_le_exp_iff.mpr (by positivity)
  obtain ⟨i,j,u⟩ := higher_power w
  let H : ℕ := 2^i
  have r : (log N)^B = exp (8*t*B) := by rw [rpow_def_of_pos l,e]
  have v : 65536 ≤ exp (8*t) := b.trans (exp_le_exp.mpr (by linarith))
  have q : exp (8*t*B) * exp (8*t) < (H:ℝ) := by
    rw [←exp_add,show 8*t*B+8*t=8*t*(B+1) by ring]
    exact j
  refine ⟨H,⟨i,rfl⟩,⟨tp,?_⟩,?_,?_⟩
  · apply le_trans _ q.le
    rw [mul_comm]
    exact mul_le_mul (exp_le_exp.mpr (by nlinarith)) v (by norm_num) (exp_pos _).le
  · rw [log_le_iff_le_exp (show 0 < (H:ℝ) by unfold H;positivity)]
    apply u.trans
    have g : 2 ≤ exp (8*t) := by linarith only [v]
    apply le_trans (mul_le_mul_of_nonneg_right g (exp_pos (8*t*(B+1))).le)
    rw [←exp_add,factor]
    exact le_of_eq (congrArg exp (by ring))
  rw [r]
  apply lt_of_le_of_lt _ q
  rw [mul_comm]
  exact mul_le_mul_of_nonneg_left (by linarith only [v]) (exp_pos _).le

end
end EpsNets3D.Transversals.Exchange
