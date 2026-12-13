module

public import EpsNetsAnalysis.Transversals.Probability.Test

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


def factor (j : ℕ) : ℝ := multiplicity j * 6562
theorem factor_pos (j : ℕ) : 0 < factor j := mul_pos (multiplicity_pos _) (by norm_num)

def summand (n : ℕ) (q : ℝ) (j : ℕ) :=
  factor j * (n:ℝ)^(6-overlap j) * q^(8-j)
namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

theorem row_bound (n : 0 < Fintype.card I) {F : Finset (Triple I)} (f : Pasch F) :
    (∑ G ∈ copies I, M.planted.cov (M.statistic F) (M.statistic G)) ≤
      ∑ j ∈ range 5, summand (Fintype.card I) M.q j := by
  let Y := (copies I).filter fun G => ¬Disjoint (sitesOf F) (sitesOf G)
  let cost G := M.planted.cov (M.statistic F) (M.statistic G)
  have ncost (G) (g : G ∈ copies I) (a : G ∉ Y) : cost G = 0 :=
    M.independent_stat (Classical.byContradiction fun d => a (mem_filter.mpr ⟨g,d⟩))
  let c := fun G => (F ∩ G).card
  have map (G) (_ : G ∈ Y) : c G ∈ range 5 := by
    have le : (F ∩ G).card ≤ F.card := card_le_card inter_subset_left
    rw [f.four] at le
    exact mem_range.mpr (Nat.lt_succ_of_le le)
  change (∑ G ∈ copies I, cost G) ≤ _
  rw [← sum_subset (show Y ⊆ copies I from filter_subset _ _) ncost,
    ← sum_fiberwise_of_maps_to map]
  apply sum_le_sum
  intro j _
  let Z := Y.filter fun G => c G = j
  have part (G) (h : G ∈ Z) : Pasch G ∧ ¬Disjoint (sitesOf F) (sitesOf G) := by
    obtain ⟨a,b⟩ := mem_filter.mp (mem_filter.mp h).1
    exact ⟨copies_mem.mp a,b⟩
  have same (G) (h : G ∈ Z) : (F ∩ G).card = j := (mem_filter.mp h).2
  have b (G) (h : G ∈ Z) : cost G ≤ 6562*M.q^(8-j) := by
    apply (le_abs_self _).trans
    rw [← same G h]
    exact M.covariance_bound f (part G h).1
  have := M.pos
  apply le_trans (sum_le_sum b)
  rw [sum_const,nsmul_eq_mul]
  exact (mul_le_mul_of_nonneg_right (pair_count n f part j same) (by positivity)).trans_eq
    (by unfold summand factor;ring)

theorem test_variance (n : 0 < Fintype.card I) :
    M.planted.var M.countTest ≤
      (copies I).card * ∑ j ∈ range 5, summand (Fintype.card I) M.q j := by
  unfold countTest
  rw [Law.var_sum _ _ M.statistic]
  apply le_trans (sum_le_sum (fun F hf => M.row_bound n (copies_mem.mp hf)))
  rw [sum_const,nsmul_eq_mul]

theorem copies_pos (n : 12 ≤ Fintype.card I) : (0:ℝ) < (copies I).card := by
  have hn : (0:ℝ) < Fintype.card I := by exact_mod_cast (show 0 < Fintype.card I by omega)
  have a := copies_lower (I := I) n
  have q := pow_pos hn 6
  linarith

theorem amplitude_pos (n : 12 ≤ Fintype.card I) (h : 0 < M.q) : 0 < M.amplitude :=
  mul_pos (copies_pos n) (pow_pos (mul_pos h M.a.beta_pos) _)

def rejects (y : Triple I → Bool) := M.amplitude/2 ≤ M.countTest y

theorem first_error (n : 12 ≤ Fintype.card I) (h : 0 < M.q) :
    M.null.pr M.rejects ≤
      ((copies I).card * M.q^4) / (M.amplitude / 2)^2 := by
  have a := M.amplitude_pos n h
  apply le_trans (M.null.deviation M.countTest (by positivity : (0:ℝ) < M.amplitude/2)
    M.rejects (fun y e => by rw [M.test_null_zero,sub_zero];exact le_trans e (le_abs_self _)))
  rw [M.test_null_var]
  have b : M.q*(1-M.q) ≤ M.q := mul_le_of_le_one_right h.le (by linarith)
  exact div_le_div_of_nonneg_right
    (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ M.variance_nonneg b _) (Nat.cast_nonneg _))
      (sq_nonneg _)

theorem second_error (n : 12 ≤ Fintype.card I) (h : 0 < M.q) :
    M.planted.pr (fun y => ¬M.rejects y) ≤
      ((copies I).card * ∑ j ∈ range 5, summand (Fintype.card I) M.q j) /
        (M.amplitude / 2)^2 := by
  have a := M.amplitude_pos n h
  apply le_trans (M.planted.deviation M.countTest (by positivity : (0:ℝ) < M.amplitude/2)
    (fun y => ¬M.rejects y) ?_)
  · exact div_le_div_of_nonneg_right (M.test_variance (by omega)) (sq_nonneg _)
  intro y e
  unfold rejects at e
  rw [M.test_mean]
  exact (by linarith : M.amplitude/2 ≤ -(M.countTest y-M.amplitude)).trans (neg_le_abs _)

end Experiment

end
end EpsNets3D.Transversals.Prob
