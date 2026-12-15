module

public import EpsNetsAnalysis.Transversals.Proof17.Outside

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem ninth_power (v : 2 ≤ z) (e : startL ≤ l) :
    exp (-l*z) * (z/2) ≤ exp (-2*l) * (2/z)^8 := by
  have a : 0 < z := by linarith
  have b : 0 < l := start_pos.trans_le e
  have t : (2*l)/9 ≤ l*z/9 := by nlinarith
  have g : 1 ≤ 2*l/9+0 := by unfold startL at e;linarith
  have k := decreasing t g
  rw [add_zero,add_zero] at k
  have u := pow_le_pow_left₀ (by positivity) k 9
  rw [mul_pow,mul_pow,← exp_nat_mul,← exp_nat_mul] at u
  push_cast at u
  rw [show 9 * -(l*z/9) = -l*z by ring,show 9 * -(2*l/9) = -2*l by ring] at u
  field_simp at u ⊢
  linarith only [u]

set_option maxHeartbeats 600000 in
theorem early_decay : exp (-2*startL) ≤ (1664/1000000)^2 := by
  rw [show -2*startL = (2:ℕ)*(-startL) by push_cast;ring,exp_nat_mul]
  apply pow_le_pow_left₀ (exp_pos _).le
  apply taylor 16 start_pos.le (by norm_num)
  norm_num [startL,sum_range_succ,Nat.factorial]

set_option maxHeartbeats 600000 in
theorem late_decay : exp (-2*splitL) ≤ (504/1000000)^2 := by
  rw [show -2*splitL = (2:ℕ)*(-splitL) by push_cast;ring,exp_nat_mul]
  apply pow_le_pow_left₀ (exp_pos _).le
  apply taylor 16 split_pos.le (by norm_num)
  norm_num [splitL,sum_range_succ,Nat.factorial]

theorem high_end : high 160 = 75/10000 := by
  rw [high,show level 160 = 7500 by decide +kernel];norm_num

theorem far_target (v : 2 ≤ z) : target z ≤ high 160 * (2/z)^8 := by
  have a : 0 < z := by linarith
  obtain ⟨h,k⟩ := far window1.1 (by norm_num) window1.2 v
  obtain ⟨m,n⟩ := far window2.1 (by norm_num) window2.2 v
  have i := far_tail v start_pos.le (by norm_num) h k (K:=568)
    (by norm_num [tailP,startL]) (by norm_num)
  have j := far_tail v split_pos.le (by norm_num) m n (K:=1044)
    (by norm_num [tailP,splitL]) (by norm_num)
  have w : 0 ≤ (2/z)^8 := by positivity
  have u := (ninth_power v le_rfl).trans (mul_le_mul_of_nonneg_right early_decay w)
  have t := (ninth_power v start_le).trans (mul_le_mul_of_nonneg_right late_decay w)
  rw [target,high_end]
  linarith only [i,j,u,t,w,far_charge v,tail_nn window1.1 a.le split_pos.le]

end
end EpsNets3D.Transversals.Records.Large
