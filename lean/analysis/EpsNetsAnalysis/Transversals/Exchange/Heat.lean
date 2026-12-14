module

public import EpsNetsAnalysis.Transversals.Exchange.Light

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


def temp (H k : ℕ) (t : ℝ) := 1/(512*k*H*exp t)
def tax (H k : ℕ) (t : ℝ) := 512*k*H/t
def weight (H : ℕ) (t : ℝ) := (H:ℝ)^2/(128*exp t)

theorem temp_pos (a : 0 < H) (b : 0 < k) (t : ℝ) : 0 < temp H k t := by
  unfold temp
  positivity

theorem tax_pos (H k : ℕ) (a : 0 < t) : 0 ≤ tax H k t := by
  unfold tax
  positivity

theorem weight_big (a : 256*exp t ≤ H) (u : 0 ≤ t) : 16 ≤ weight H t := by
  have v := one_le_exp_iff.mpr u
  rw [weight,le_div_iff₀ (by positivity)]
  linarith only [mul_le_mul a a (by positivity) (by positivity),
    mul_le_mul_of_nonneg_left v (exp_pos t).le,exp_pos t]

theorem temp_weight (a : 0 < H) (b : 0 < k) (t : ℝ) :
    temp H k t * (4*((H*k:ℕ):ℝ)*H^2) = weight H t := by
  unfold temp weight
  push_cast
  field_simp
  norm_num

theorem toll_heavy (a : 0 < H) (b : 0 < k) (c : 0 < t)
    (h : t*H^2/128 ≤ p) : weight H t ≤ temp H k t * (tax H k t * p) := by
  have eq : weight H t = temp H k t * (tax H k t * (t*H^2/128)) := by
    unfold temp weight tax
    field_simp
  rw [eq]
  exact mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_left h (tax_pos _ _ c)) (temp_pos a b _).le

theorem fault_dep (Z : Zone n l) (p : ℝ) :
    Depends (region H Z.span) (fun y => exp (p * fault Z y)) := by
  intro x y h
  simp only [fault,fails_dep Z x y h]

theorem fault_avg (Z : Zone n (H*k)) {f : Layer H n → ℝ} (w : ∀ i,0 ≤ f i ∧ f i ≤ 1)
    (v : ∀ i,f i ≤ 1/2) (a : 256*exp t ≤ H) (b : 0 < k) (c : 0 < t) :
    (product (fun i => bern _ (w i))).avg (fun y => exp (temp H k t * fault Z y)) ≤
      exp (weight H t/16 + temp H k t * (tax H k t * toll Z f)) := by
  let P := product (fun i => bern _ (w i))
  have h : 0 < H := by exact_mod_cast (show (0:ℝ) < H from lt_of_lt_of_le (by positivity) a)
  have l := weight_big a c.le
  by_cases d : toll Z f ≤ t*H^2/128
  · simp only [fault,mul_ite,mul_zero,temp_weight h b]
    rw [exp_event]
    have e := mul_le_mul_of_nonneg_right (quiet_fail w v c.le d a) (exp_pos (weight H t)).le
    unfold weight at e
    rw [←exp_add] at e
    have j : exp (-2*weight H t + weight H t) ≤ 1 :=
      exp_le_one_iff.mpr (by linarith only [l])
    have u := mul_nonneg (temp_pos h b t).le
      (mul_nonneg (tax_pos H k c) (toll_pos Z (fun i => (w i).1)))
    apply le_trans _ (add_one_le_exp _)
    have l' : P.pr (fails Z)*exp (weight H t) ≤ 1 := e.trans j
    change 1+P.pr (fails Z)*(exp (weight H t)-1) ≤ _
    linarith only [l,u,l',P.pr_pos (fails Z)]
  rw [←P.avg_const (exp _)]
  apply Law.avg_le
  intro x
  rw [exp_le_exp]
  have e := toll_heavy h b c (le_of_not_ge d)
  unfold fault
  split
  · rw [temp_weight h b]
    linarith only [l,e]
  rw [mul_zero]
  linarith only [l,e]

end
end EpsNets3D.Transversals.Exchange
