module

public import EpsNetsAnalysis.Transversals.Proof19.HyperFamily

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

def sgn (b : Bool) : ℤ := if b then 1 else -1

theorem sq_one (b : Bool) : sgn b ^ 2 = 1 := by cases b <;> norm_num [sgn]

theorem abs_one (b : Bool) : |sgn b| = 1 := by cases b <;> norm_num [sgn]

theorem approx {x : ℝ} (h : |x| ≤ 1) : exp x ≤ 1 + x + x^2 := by
  have u := (le_abs_self _).trans (exp_bound h (by decide : 0 < 2))
  rw [sq_abs] at u
  norm_num [sum_range_succ,Nat.factorial] at u
  nlinarith [sq_nonneg x]

theorem sign_mgf {x : ℝ} (b : |x| ≤ 1) :
    avg (fun a : Bool => exp (x*sgn a)) ≤ exp (x^2) := by
  simp [avg,sgn]
  have y := approx (show |-x| ≤ 1 by simpa using b)
  linarith [approx b,add_one_le_exp (x^2)]

theorem average_prod [DecidableEq A] (f : A → Bool → ℝ) :
    avg (fun w : A → Bool => ∏ a, f a (w a)) = ∏ a, avg (f a) := by
  unfold avg
  rw [prod_div_distrib,prod_const,card_univ,Fintype.card_fun,Nat.cast_pow,Fintype.prod_sum]

end
end EpsNets3D.Transversals.Hard.Signs
