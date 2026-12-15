module

public import EpsNetsAnalysis.Transversals.Progress.Sharing
public import Mathlib.Analysis.MeanInequalities
public import Mathlib.Analysis.Convex.Mul

@[expose] public section
namespace EpsNets3D.Transversals.Sinks
open Finset Real
noncomputable section

def beta (n : ℕ) : ℝ := 1-(1-1/(n:ℝ))^n

private theorem one {n : ℕ} (p : 0 < n) : 0 ≤ 1-1/(n:ℝ) := by
  have h : (1:ℝ) ≤ n := by exact_mod_cast p
  exact sub_nonneg.mpr (div_le_self zero_le_one h)

theorem bounds {n : ℕ} (p : 0 < n) :
    1/2 ≤ 1-exp (-1) ∧ 1-exp (-1) < beta n ∧ beta n ≤ 1 := by
  have h : 0 < (n:ℝ) := by positivity
  have a : 2 ≤ exp 1 := by linarith [add_one_le_exp (1:ℝ)]
  have e : 1 - 1/(n:ℝ) < exp (-(1/(n:ℝ))) := by
    linarith [add_one_lt_exp (show -(1/(n:ℝ)) ≠ 0 by exact neg_ne_zero.mpr (by positivity))]
  have k := pow_lt_pow_left₀ e (one p) p.ne'
  rw [← exp_nat_mul,show (n:ℝ)*(-(1/(n:ℝ))) = -1 by field_simp] at k
  unfold beta
  refine ⟨?_,by linarith,by linarith [pow_nonneg (one p) n]⟩
  rw [exp_neg]
  have b := one_div_le_one_div_of_le (by norm_num : (0:ℝ) < 2) a
  rw [one_div (exp 1)] at b
  linarith

-- 未参加取整的点用零补齐。y 是线性规划中对该汇点收取的收益。
theorem covered {n : ℕ} (hn : 0 < n) (p : Fin n → ℝ)
    (prob : ∀ i, 0 ≤ p i ∧ p i ≤ 1)
    {y : ℝ} (hy : 0 ≤ y) (uy : y ≤ 1) (mass : y ≤ ∑ i, p i) :
    beta n*y ≤ 1 - ∏ i, (1-p i) := by
  have np : 0 < (n:ℝ) := by positivity
  have term (i : Fin n) : 0 ≤ 1-p i := sub_nonneg.mpr (prob i).2
  have z : 0 ≤ ∏ i, (1-p i) := prod_nonneg (fun i _ => term i)
  have am := Real.geom_mean_le_arith_mean univ (fun _ : Fin n => (1:ℝ))
    (fun i => 1-p i) (by simp) (by simpa using np) (fun i _ => term i)
  simp only [rpow_one,one_mul,sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,mul_one,
    sum_sub_distrib] at am
  have b : (∏ i, (1-p i)) ^ ((n:ℝ)⁻¹) ≤ 1-y/(n:ℝ) := by
    refine am.trans ?_
    rw [sub_div,div_self np.ne']
    exact sub_le_sub_left (div_le_div_of_nonneg_right mass np.le) _
  have h := pow_le_pow_left₀ (rpow_nonneg z _) b n
  rw [rpow_inv_natCast_pow z hn.ne'] at h
  have chord := (convexOn_pow (𝕜:=ℝ) n).2 (show (1-1/(n:ℝ)) ∈ Set.Ici 0 from one hn)
    (show (1:ℝ) ∈ Set.Ici 0 from zero_le_one) hy (sub_nonneg.mpr uy) (by ring)
  simp only [smul_eq_mul,one_pow,mul_one] at chord
  rw [show y*(1-1/(n:ℝ))+(1-y) = 1-y/(n:ℝ) by ring] at chord
  unfold beta
  linarith only [h,chord]

theorem final_cost {n : ℕ} (hn : 0 < n) {B O : ℝ} (pos : 0 ≤ B)
    (finite : (7+3*beta n/(9+2*beta n))*B ≤ 12*O) :
    (7+3*(1-exp (-1))/(9+2*(1-exp (-1))))*B ≤ 12*O := by
  obtain ⟨a,b,_⟩ := bounds hn
  refine le_trans (mul_le_mul_of_nonneg_right (add_le_add le_rfl ?_) pos) finite
  rw [div_le_div_iff₀ (by linarith) (by linarith)]
  linarith

end
end EpsNets3D.Transversals.Sinks
