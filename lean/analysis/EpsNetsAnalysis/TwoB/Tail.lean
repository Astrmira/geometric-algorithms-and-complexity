module

public import EpsNetsAnalysis.TwoB.Moments

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] [Fintype V]


open Real

/-- 将每个固定见证的坏事件放大为一个指数函数。 -/
def pen (w : X → ℝ) (R : Finset X) : ℝ := exp ((∑ x, w x)/4 - ∑ x ∈ R, w x)

theorem half_exp {w : ℝ} (h : 0 ≤ w) :
    (1+exp (-w))/2 ≤ exp ((-w+w^2)/2) := by
  have hn : (1+w) * exp (-w) ≤ 1 := by
    rw [exp_neg,← div_eq_mul_inv,div_le_one (exp_pos w)]
    linarith [add_one_le_exp w]
  have e : exp (-w) ≤ 1-w+w^2 := by
    apply le_of_mul_le_mul_left _ (show 0 < 1+w by linarith)
    nlinarith [pow_nonneg h 3]
  linarith [add_one_le_exp ((-w+w^2)/2)]

theorem avg_pen (w : X → ℝ) (h : ∀ x, 0 ≤ w x) :
    avg (pen w) ≤ exp (-(gain w)/4) := by
  have e : pen w = fun R => exp ((∑ x, w x)/4) * ∏ x ∈ R, exp (-w x) := by
    ext R
    rw [← exp_sum,sum_neg_distrib,← exp_add,← sub_eq_add_neg]
    rfl
  rw [e,avg_mul,avg_prod]
  calc
    _ ≤ exp ((∑ x, w x)/4) * ∏ x, exp ((-w x+(w x)^2)/2) := by
      apply mul_le_mul_of_nonneg_left _ (exp_pos _).le
      exact prod_le_prod₀ (fun _ _ => by positivity) (fun x _ => half_exp (h x))
    _ = _ := by
      rw [← exp_sum,← exp_add]
      congr 1
      simp only [gain,div_eq_mul_inv,sum_sub_distrib,sum_add_distrib,sum_neg_distrib,
        ← mul_sum,← sum_mul]
      ring

theorem small_exp : exp (-12) ≤ 1/4096 := by
  have h : (2:ℝ) ≤ exp 1 := by linarith [add_one_le_exp 1]
  have hp := pow_le_pow_left₀ (by norm_num) h 12
  rw [← exp_nat_mul] at hp
  norm_num at hp
  rw [exp_neg,← one_div]
  exact one_div_le_one_div_of_le (by norm_num) hp

theorem exp_card_bound (X : Type) [Fintype X] :
    (∑ S : Finset X, exp ((S.card : ℝ) * (-12))) ≤ exp ((Fintype.card X : ℝ) / 4096) := by
  have m := sum_prod_all (fun _ : X => exp (-12))
  simp only [prod_const,card_univ,← exp_nat_mul] at m
  rw [m,div_eq_mul_one_div,exp_nat_mul]
  apply pow_le_pow_left₀ (by positivity)
  linarith [small_exp,add_one_le_exp (1/4096)]


/-- 已选定的每个见证只依赖于候选集，随后才对保留的点集取平均。 -/
theorem small_union_bound (A : Finset (Finset X)) (w : Finset X → X → ℝ)
    (hn : 24000 ≤ Fintype.card X)
    (hs : ∀ S ∈ A, 100000 * S.card ≤ Fintype.card X)
    (hw : ∀ S ∈ A, ∀ x, 0 ≤ w S x)
    (hg : ∀ S ∈ A, (Fintype.card X : ℝ)/256 ≤ gain (w S)) :
    avg (fun R => ∑ S ∈ A, pen (w S) R) ≤ 1/4096 := by
  let n : ℝ := Fintype.card X
  let t := (12/100000 - 1/1024)*n
  have n0 : (24000:ℝ) ≤ n := by unfold n; exact_mod_cast hn
  have p (S : Finset X) (h : S ∈ A) :
      avg (pen (w S)) ≤ exp t * exp ((S.card : ℝ)*(-12)) := by
    have b : (100000:ℝ)*S.card ≤ n := by unfold n; exact_mod_cast hs S h
    rw [← exp_add]
    apply (avg_pen (w S) (hw S h)).trans
    apply exp_le_exp.mpr
    unfold t n at *
    linarith [hg S h]
  rw [avg_sum]
  refine (sum_le_sum p).trans ?_
  rw [← mul_sum]
  have ub : (∑ S ∈ A, exp ((S.card : ℝ) * (-12))) ≤ exp (n/4096) :=
    le_trans (sum_le_sum_of_subset_of_nonneg (subset_univ _) fun _ _ _ => (exp_pos _).le)
      (exp_card_bound X)
  refine (mul_le_mul_of_nonneg_left ub (exp_pos t).le).trans ?_
  rw [← exp_add]
  refine le_trans (exp_le_exp.mpr ?_) small_exp
  unfold t
  linarith

end
end EpsNets3D.TwoB
