module

public import EpsNetsAnalysis.Transversals.Shared.Penalty

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def price (d : ℕ) (t : ℝ) := (cut d t+log t)/beta d t
def prob (d : ℕ) (t : ℝ) := 1-exp (-price d t)

theorem price_pos (D : 4 ≤ d) (T : 1 ≤ t) : 0 < price d t :=
  div_pos (add_pos_of_pos_of_nonneg (cut_pos D T) (log_nonneg T)) (beta_pos d T)

theorem bounds (D : 4 ≤ d) (T : 1 ≤ t) : 0 ≤ prob d t ∧ prob d t ≤ 1 :=
  ⟨sub_nonneg.mpr (exp_le_one_iff.mpr (neg_nonpos.mpr (price_pos D T).le)),
    sub_le_self _ (exp_pos _).le⟩

theorem prob_le (d : ℕ) (t : ℝ) : prob d t ≤ price d t := by
  unfold prob
  linarith only [add_one_le_exp (-price d t)]

variable {B : Fin (batch d t) → Test d} {H : Finset (Finset (Fin (batch d t)))}

theorem thinning_cost (D : 4 ≤ d) (T : 1 ≤ t)
    (h : ∀ S ∈ H, Strict B S ∧ beta d t ≤ (S.card:ℝ)) :
    (draws _ (bounds D T)).avg
      (fun y => ((H.filter (fun S => Disjoint S (chosen y))).card:ℝ)) ≤ 1 := by
  have a : 0 < t := by linarith
  have b := beta_pos d T
  rw [misses]
  have u (S) (m : S ∈ H) : (1-prob d t)^S.card ≤
      exp (-(cut d t/beta d t)*S.card) * (1/t) := by
    rw [prob,sub_sub_cancel,←exp_nat_mul,show 1/t = exp (-log t) by rw [exp_neg,exp_log a,one_div],←exp_add]
    rw [exp_le_exp,price]
    have w := mul_le_mul_of_nonneg_left (h S m).2 (log_nonneg T)
    field_simp
    linarith only [w]
  apply (sum_le_sum u).trans
  rw [← sum_mul]
  exact (mul_le_mul_of_nonneg_right (repair_cost D T h) (by positivity : 0 ≤ 1/t)).trans_eq
    (mul_one_div_cancel a.ne')

end
end EpsNets3D.Transversals.Shared
