module

public import EpsNetsAnalysis.Transversals.Proof17.TraceRates

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {a b r d : ℝ} {F : ℝ → ℝ → ℝ}

set_option maxHeartbeats 600000 in
theorem head_rate :
    startL/4 * (rate (24/40) startL (366/100) * exp (-(24/40)*startL)) ≤ 36/1000 := by
  have h : exp (-((24/40)*startL)) ≤ 215/10000 := by
    apply taylor 16 (by unfold startL;norm_num) (by norm_num)
    norm_num [startL,sum_range_succ,Nat.factorial]
  rw [neg_mul]
  unfold startL rate at *
  linarith only [h]

set_option maxHeartbeats 600000 in
theorem middle_rate :
    rate (30/40) startL (553/100) * exp (-(30/40)*startL) / (30/40) ≤ 21/1000 := by
  have h : exp (-((30/40)*startL)) ≤ 83/10000 := by
    apply taylor 16 (by unfold startL;norm_num) (by norm_num)
    norm_num [startL,sum_range_succ,Nat.factorial]
  rw [neg_mul]
  unfold startL rate at *
  linarith only [h]

set_option maxHeartbeats 600000 in
theorem last_rate :
    rate (33/40) splitL (746/100) * exp (-(33/40)*splitL) / (33/40) ≤ 5/1000 := by
  have h : exp (-((33/40)*splitL)) ≤ 19/10000 := by
    apply taylor 16 (by unfold splitL;norm_num) (by norm_num)
    norm_num [splitL,sum_range_succ,Nat.factorial]
  rw [neg_mul]
  unfold splitL rate at *
  linarith only [h]

theorem small_square (y : 15 ≤ s) : (s+2)^2*exp (-s) ≤ 289/1000000 := by
  have e := decreasing (c:=1) (show (15:ℝ)/2 ≤ s/2 by linarith) (by norm_num)
  have z : 0 ≤ s := by linarith
  have w := pow_le_pow_left₀ (show 0 ≤ (s/2+1)*exp (-(s/2)) by positivity) e 2
  rw [mul_pow,mul_pow,← exp_nat_mul,← exp_nat_mul] at w
  push_cast at w
  rw [show 2* -(s/2) = -s by ring,show 2 * -((15:ℝ)/2) = -15 by ring] at w
  linarith only [w,five_exp]

theorem small_price (h : 0 < q) (v : q ≤ 61/150) :
    startL/4 * small (startL/q) ≤ q/10000 := by
  let y := startL/q
  have p : 15 ≤ y := (le_div_iff₀ h).mpr (by unfold startL;linarith)
  have w : y * small y ≤ 4/10000 := by
    rw [small]
    linarith only [small_square p,exp_pos (-y),mul_le_mul_of_nonneg_right p (exp_pos (-y)).le]
  have d := mul_le_mul_of_nonneg_left w h.le
  rw [← mul_assoc,show q*y=startL by unfold y;field_simp] at d
  exact show startL/4*small y ≤ q/10000 by linarith

end
end EpsNets3D.Transversals.Records.Large
