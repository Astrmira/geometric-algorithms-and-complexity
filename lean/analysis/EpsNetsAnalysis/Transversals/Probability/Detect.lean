module

public import EpsNetsAnalysis.Transversals.Probability.Risk

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


open Filter Topology

theorem Law.pr_nonneg {Ω : Type} [Fintype Ω] (P : Law Ω) (u : Ω → Prop) : 0 ≤ P.pr u :=
  sum_nonneg fun x _ => mul_nonneg (P.nonneg x) (by by_cases h : u x <;> simp [h])

theorem diverge_power {f : ℕ → ℝ} (h : Tendsto f atTop atTop) (j : ℕ) (p : 0 < j) :
    Tendsto (fun n => f n ^ j) atTop atTop := by
  apply tendsto_atTop_mono' atTop _ h
  filter_upwards [h.eventually (eventually_ge_atTop 1)] with n e
  exact (pow_one _).symm.le.trans (pow_le_pow_right₀ e p)

theorem scaled_limit (q : ℕ → ℝ) (qc : ∀ n, 0 ≤ q n)
    (h : Tendsto (fun n => scale n*q n) atTop atTop) :
    Tendsto (fun n => ∑ j ∈ range 5, scaledTerm n (q n) j) atTop (𝓝 0) := by
  have each (j) (hj : j ∈ range 5) :
      Tendsto (fun n => scaledTerm n (q n) j) atTop (𝓝 0) := by
    have bound : Tendsto (fun n : ℕ => (n:ℝ)^overlap j * (q n)^j) atTop atTop := by
      by_cases e : j = 0
      · subst j
        simpa only [show overlap 0 = 1 by rfl,pow_zero,mul_one,pow_one] using
          (tendsto_natCast_atTop_atTop (R := ℝ))
      apply tendsto_atTop_mono' atTop _ (diverge_power h j (Nat.pos_of_ne_zero e))
      filter_upwards [eventually_ge_atTop 1] with n np
      rw [mul_pow]
      exact mul_le_mul_of_nonneg_right
        (scale_le np j _ (overlap_main (Nat.le_of_lt_succ (mem_range.mp hj)))) (pow_nonneg (qc _) _)
    exact tendsto_const_nhds.div_atTop bound
  simpa using tendsto_finsetSum (range 5) each

/-- 四边检验的一类和二类错误同时趋于零。每种无标号边集只计一次。 -/
theorem Experiment.detection (M : ∀ n, Experiment (Fin n)) (a : Bias) (bias : ∀ n, (M n).a = a)
    (dense : Tendsto (fun n => (M n).mbar / scale n) atTop atTop) :
    Tendsto (fun n => (M n).null.pr (M n).rejects) atTop (𝓝 0) ∧
    Tendsto (fun n => (M n).planted.pr (fun y => ¬(M n).rejects y)) atTop (𝓝 0) := by
  have d : Tendsto (fun n => scale n * (M n).q) atTop atTop := by
    apply tendsto_atTop_mono' atTop _ dense
    filter_upwards [eventually_ge_atTop 1] with n h
    simpa only [Fintype.card_fin] using (M n).mean_upper (by rw [Fintype.card_fin];exact h)
  let c := 184320/a.beta^8
  have first : Tendsto (fun n => c*(1/(scale n * (M n).q)^4)) atTop (𝓝 0) := by
    have t := (tendsto_const_nhds (x := (1:ℝ))).div_atTop (diverge_power d 4 (by decide))
    simpa only [mul_zero] using t.const_mul c
  have second : Tendsto (fun n => c*∑ j ∈ range 5, scaledTerm n (M n).q j) atTop (𝓝 0) := by
    simpa only [mul_zero] using (scaled_limit _ (fun n => (M n).pos) d).const_mul c
  have good : ∀ᶠ n in atTop, 12 ≤ Fintype.card (Fin n) ∧ 0 < (M n).q := by
    filter_upwards [eventually_ge_atTop 12,d.eventually (eventually_gt_atTop 0)] with n hn q
    refine ⟨by rwa [Fintype.card_fin],?_⟩
    exact pos_of_mul_pos_right q (Real.sqrt_nonneg _)
  constructor
  · apply squeeze_zero' (Eventually.of_forall fun n => Law.pr_nonneg _ _) _ first
    filter_upwards [good] with n hn
    simpa only [Fintype.card_fin,bias,c] using ((M n).risk_bounds hn.1 hn.2).1
  apply squeeze_zero' (Eventually.of_forall fun n => Law.pr_nonneg _ _) _ second
  filter_upwards [good] with n hn
  simpa only [Fintype.card_fin,bias,c] using ((M n).risk_bounds hn.1 hn.2).2

end
end EpsNets3D.Transversals.Prob
