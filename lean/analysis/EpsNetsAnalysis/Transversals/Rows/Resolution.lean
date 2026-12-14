module

public import EpsNetsAnalysis.Transversals.Rows.Integral
public import EpsNetsAnalysis.Transversals.Grid.Real

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


theorem resolution (v : 0 < n) (h : 1 ≤ log n) (p : 1 ≤ log (log n)) :
    ∃ k : ℕ,2*n < 2^(2^k) ∧ rate k ≤ 400000*log n*log (log n)^2 := by
  obtain ⟨k,l,r⟩ := exists_nat_pow_near (x:=4*log n) (y:=(2:ℝ)) (by linarith) (by norm_num)
  have c : log (2*(n:ℝ)) < log ((2:ℝ)^(2^(k+1):ℕ)) := by
    rw [log_mul (by norm_num) (by positivity),log_pow,Nat.cast_pow,Nat.cast_ofNat]
    nlinarith [log_two_gt_d9,log_two_lt_d9]
  have d := (log_lt_log_iff (by positivity) (by positivity)).mp c
  refine ⟨k+1,by exact_mod_cast d,?_⟩
  have y := log_le_log (by positivity) l
  rw [log_pow,log_mul (by norm_num) (by linarith),log_four_eq] at y
  have q : ((k+1:ℕ):ℝ)+1 ≤ 10*log (log n) := by
    push_cast
    nlinarith [log_two_gt_d9,log_two_lt_d9,Nat.cast_nonneg (α:=ℝ) k]
  have u : (2:ℝ)^(k+1) ≤ 8*log n := by rw [pow_succ];linarith
  unfold rate
  apply (mul_le_mul (mul_le_mul_of_nonneg_left u (by norm_num : (0:ℝ) ≤ 400))
    (pow_le_pow_left₀ (by positivity) q 2) (by positivity) (by positivity)).trans
  nlinarith [mul_nonneg (show 0 ≤ log n by linarith) (sq_nonneg (log (log n)))]


end
end EpsNets3D.Transversals.Rows
