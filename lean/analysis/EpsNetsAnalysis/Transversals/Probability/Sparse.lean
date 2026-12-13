module

public import EpsNetsAnalysis.Transversals.Probability.Degree

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


open Filter Topology

theorem binom_lower {n k : ℕ} (h : 2*k ≤ n) :
    (n:ℝ)^k ≤ (2:ℝ)^k * k.factorial * n.choose k := by
  have c : (n:ℝ) ≤ 2*((n+1-k:ℕ):ℝ) := by exact_mod_cast (show n ≤ 2*(n+1-k) by omega)
  have f : (0:ℝ) < k.factorial := by exact_mod_cast k.factorial_pos
  have b := (div_le_iff₀ f).mp (Nat.pow_le_choose k n)
  apply le_trans (pow_le_pow_left₀ (Nat.cast_nonneg _) c k)
  rw [mul_pow]
  exact (mul_le_mul_of_nonneg_left b (by positivity : (0:ℝ) ≤ 2^k)).trans_eq (by ring)

theorem nscale {n : ℕ} (hn : 0 < n) : 1 ≤ scale n := by
  simpa using le_scale hn 1 0 (by decide)
namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

def mbar := M.q * ((Fintype.card I).choose 3:ℝ)

theorem energy_nonneg (D : ℕ) : 0 ≤ M.energy D :=
  sum_nonneg fun x _ => mul_nonneg (M.null.nonneg x) (sq_nonneg _)

theorem energy_bound (n : 0 < Fintype.card I) (u : M.q < 1) (D : ℕ) :
    M.energy D ≤ ∑ j ∈ Icc 1 D,
      boundCoeff (3*j/2) * (scale (Fintype.card I) * (M.q/(1-M.q)))^j := by
  rcases M.pos.eq_or_lt with z|h
  · have a (F) (p : F ∈ levels I D) : M.coef F = 0 := by
      have nz := (mem_filter.mp p).2.1.ne'
      simp [coef,v,←z,nz]
    have p : M.projection D = fun _ => 0 := by
      funext y
      exact sum_eq_zero fun F m => by rw [a F m,zero_mul]
    rw [energy,p]
    simp only [zero_pow (by decide : 2 ≠ 0),Law.avg_const,←z,zero_div,mul_zero]
    exact sum_nonneg fun _ _ => by unfold boundCoeff;positivity
  have map (F) (f : F ∈ levels I D) : F.card ∈ Icc 1 D := mem_Icc.mpr (mem_filter.mp f).2
  rw [M.energy_eq h u,← sum_fiberwise_of_maps_to map]
  exact sum_le_sum fun j _ => M.degree_bound n h u _ j (fun _ hF => (mem_filter.mp hF).2)

omit [DecidableEq I] in
theorem mean_lower (h : 6 ≤ Fintype.card I) :
    scale (Fintype.card I) * M.q ≤ 48*(M.mbar / scale (Fintype.card I)) := by
  have u := binom_lower (k := 3) h
  norm_num [Nat.factorial] at u
  rw [← mul_div_assoc,le_div_iff₀ (scale_pos (by omega))]
  unfold mbar
  have b := mul_le_mul_of_nonneg_right u M.pos
  have e := congrArg (fun c => c*M.q) (scale_sq (Fintype.card I))
  linarith only [b,e]

omit [DecidableEq I] in
theorem mean_upper (h : 0 < Fintype.card I) :
    M.mbar / scale (Fintype.card I) ≤ scale (Fintype.card I) * M.q := by
  have u : ((Fintype.card I).choose 3:ℝ) ≤ (Fintype.card I:ℝ)^3 := by
    exact_mod_cast Nat.choose_le_pow _ _
  rw [div_le_iff₀ (scale_pos h)]
  unfold mbar
  rw [← scale_sq] at u
  exact (mul_le_mul_of_nonneg_left u M.pos).trans_eq (by ring)

/-- 固定阶数的非恒定投影平方范数在稀疏区间趋于零。
允许参数随 n 改变，二值实验合法即可。 -/
theorem low_degree (M : ∀ n, Experiment (Fin n)) (D : ℕ)
    (sparse : Tendsto (fun n => (M n).mbar / scale n) atTop (𝓝 0)) :
    Tendsto (fun n => (M n).energy D) atTop (𝓝 0) := by
  have small : Tendsto (fun n => scale n * (M n).q) atTop (𝓝 0) := by
    apply squeeze_zero' _ _ (show Tendsto (fun n => 48*((M n).mbar / scale n)) atTop (𝓝 0) by
      simpa using sparse.const_mul 48)
    · exact Eventually.of_forall fun n => mul_nonneg (Real.sqrt_nonneg _) (M n).pos
    filter_upwards [eventually_ge_atTop 6] with n h
    simpa only [Fintype.card_fin] using (M n).mean_lower (by simpa using h)
  have rate : Tendsto (fun n => (M n).q) atTop (𝓝 0) := by
    apply squeeze_zero' (Eventually.of_forall fun n => (M n).pos) _ small
    filter_upwards [eventually_ge_atTop 1] with n h
    exact le_mul_of_one_le_left (M n).pos (nscale h)
  let f n := scale n * ((M n).q/(1-(M n).q))
  have tends : Tendsto f atTop (𝓝 0) := by
    simpa only [f,← mul_div_assoc,zero_div,Pi.div_def] using!
      small.div (tendsto_const_nhds (x := (1:ℝ)) |>.sub rate) (by norm_num)
  have bd : Tendsto (fun n => ∑ j ∈ Icc 1 D, boundCoeff (3*j/2) * f n ^ j) atTop (𝓝 0) := by
    have each (j) (h : j ∈ Icc 1 D) :
        Tendsto (fun n => boundCoeff (3*j/2) * f n ^ j) atTop (𝓝 0) := by
      simpa only [zero_pow (show j ≠ 0 from (Nat.ne_of_gt (mem_Icc.mp h).1)),mul_zero]
        using (tends.pow j).const_mul (boundCoeff (3*j/2))
    simpa using tendsto_finsetSum (Icc 1 D) each
  apply squeeze_zero' (Eventually.of_forall fun n => (M n).energy_nonneg D) _ bd
  filter_upwards [eventually_ge_atTop 1,rate.eventually (gt_mem_nhds (by norm_num : (0:ℝ)<1))]
    with n hn hq
  simpa only [Fintype.card_fin,f] using (M n).energy_bound (by rw [Fintype.card_fin];exact hn) hq D

end Experiment

end
end EpsNets3D.Transversals.Prob
