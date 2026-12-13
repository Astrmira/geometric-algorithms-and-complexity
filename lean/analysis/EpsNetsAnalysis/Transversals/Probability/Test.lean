module

public import EpsNetsAnalysis.Transversals.Probability.Joint
public import EpsNetsAnalysis.Transversals.Probability.Copies

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

def countTest (x : Triple I → Bool) := ∑ F ∈ copies I, M.statistic F x

def amplitude := ((copies I).card:ℝ)*(M.q*M.a.beta)^4

theorem copy_mean {F : Finset (Triple I)} (f : Pasch F) :
    M.mean F = (M.q*M.a.beta)^4 := by
  rw [mean,M.planted_stat,f.four]
  have step (i) (h : i ∈ sitesOf F) :
      M.a.law.avg (fun x => M.a.eta x ^ deg F i) = M.a.amp^2 := by
    rw [f.twice i h]
    exact M.a.eta_square
  rw [prod_congr rfl step,prod_const,f.six,Bias.beta]
  ring

theorem test_mean :
    M.planted.avg M.countTest = M.amplitude := by
  unfold countTest
  rw [Law.avg_sum _ _ M.statistic]
  change (∑ i ∈ copies I, M.mean i) = M.amplitude
  rw [sum_congr rfl (fun _ h => M.copy_mean (copies_mem.mp h)),sum_const,nsmul_eq_mul]
  rfl

theorem test_null_zero : M.null.avg M.countTest = 0 := by
  unfold countTest
  rw [Law.avg_sum _ _ M.statistic]
  exact sum_eq_zero fun F h => M.null_stat (card_pos.mp (by rw [(copies_mem.mp h).four];decide))

theorem test_null_var :
    M.null.var M.countTest = ((copies I).card:ℝ) * (M.q*(1-M.q))^4 := by
  rw [Law.var_eq,M.test_null_zero]
  simp only [sq,zero_mul,sub_zero]
  unfold countTest
  simp only [sum_mul,mul_sum,Law.avg_sum,M.null_product]
  rw [← nsmul_eq_mul,← sum_const]
  apply sum_congr rfl
  intro G g
  rw [sum_eq_single_of_mem G g]
  · simp [(copies_mem.mp g).four]
  · intro F _ n
    rw [ite_eq_right n]

theorem covariance_bound {F G : Finset (Triple I)} (f : Pasch F) (g : Pasch G) :
    |M.planted.cov (M.statistic F) (M.statistic G)| ≤
      6562*M.q^(8-(F ∩ G).card) := by
  have count := card_union_add_card_inter F G
  rw [f.four,g.four] at count
  have range : (F ∪ G).card ≤ 8 := by omega
  have pair := M.joint_bound F G
  rw [mul_pow] at pair
  have p := M.pos
  have r1 : (3:ℝ)^(F ∪ G).card ≤ 6561 :=
    (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 3) range).trans_eq (by norm_num)
  have r2 := mul_le_mul (M.mean_bound F) (M.mean_bound G) (abs_nonneg _) (by positivity)
  rw [← abs_mul,← pow_add,f.four,g.four] at r2
  have r3 : M.q^8 ≤ M.q^(F ∪ G).card := pow_le_pow_of_le_one p M.upper range
  rw [show 8-(F ∩ G).card = (F ∪ G).card by omega,Law.cov]
  apply le_trans (abs_sub _ _)
  apply le_trans (add_le_add (pair.trans (mul_le_mul_of_nonneg_right r1 (by positivity))) (r2.trans r3))
  linarith

end Experiment

end
end EpsNets3D.Transversals.Prob
