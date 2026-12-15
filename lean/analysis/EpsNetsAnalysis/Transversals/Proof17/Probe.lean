module

public import EpsNetsAnalysis.Transversals.Proof17.Allowance

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}
  {a b l s : ℝ}
open Real
variable [IsProbabilityMeasure μ]

/-- 如果连续不等式在一点失效，就以违反量的正部为测试函数。 -/
theorem detect (g : ℝ → ℝ) (c : Continuous g) (b : ℝ)
    (h : ∀ f : ℝ → ℝ, Continuous f → (∀ x, 0 ≤ f x) → (∀ x, x ≤ 3/5 → f x = 0) →
      (∀ x, 1 ≤ x → f x = 0) → b * wedge f 1 ≤ zeroth (fun x => g x * f x) 1)
    (y : ℝ) (v : 3/5 < y) (u : y < 1) : b * (1-y) ≤ g y := by
  by_contra! n
  let f := fun x => max 0 (min (b*(1-x)-g x) (min (x-3/5) (1-x)))
  have w : Continuous f := by unfold f;fun_prop
  have m (x) : 0 ≤ f x := le_max_left ..
  have r (x) (p : x ≤ 3/5) : f x = 0 :=
    max_eq_left ((min_le_right ..).trans ((min_le_left ..).trans (sub_nonpos.mpr p)))
  have t (x) (p : 1 ≤ x) : f x = 0 :=
    max_eq_left ((min_le_right ..).trans ((min_le_right ..).trans (sub_nonpos.mpr p)))
  have a := h f w m r t
  rw [wedge_eq w,← intervalIntegral.integral_const_mul] at a
  apply a.not_gt
  apply intervalIntegral.integral_lt_integral_of_continuousOn_of_le_of_exists_lt
    zero_lt_one (c.mul w).continuousOn (by fun_prop)
  · intro x _
    by_cases o : g x ≤ b*(1-x)
    · rw [← mul_assoc]
      exact mul_le_mul_of_nonneg_right o (m x)
    have z : f x = 0 := max_eq_left ((min_le_left ..).trans (sub_nonpos.mpr (le_of_not_ge o)))
    simp [z]
  refine ⟨y,⟨by linarith,u.le⟩,?_⟩
  rw [← mul_assoc]
  apply mul_lt_mul_of_pos_right n
  unfold f
  exact (lt_min (sub_pos.mpr n) (lt_min (sub_pos.mpr v) (sub_pos.mpr u))).trans_le (le_max_right _ _)

theorem convex_use (d : Setup R p q μ) (e : Uniform μ) (n : ℕ) (h : 6 ≤ l)
    (r : 0 < a) (m : a < 2*l/5) :
    use R p q n l ≤ small (l/q) + capA (l-a)/a := by
  have p0 : 0 < l := by linarith
  have u : 3/5 < (l-a)/l := (lt_div_iff₀ p0).mpr (by linarith)
  have v : (l-a)/l < 1 := (div_lt_iff₀ p0).mpr (by linarith)
  let g := fun y => capA (l*y)/l
  have c : Continuous g := by unfold g capA;fun_prop
  have s := detect g c (use R p q n l - small (l/q)) (fun f k y b o => by
    have p := scaled d n p0 k y o
    have w := convex_fee e d.pos (d.maxq.trans (by norm_num)) h k y b o
    unfold g;linarith only [p,w]) _ u v
  unfold g at s
  rw [mul_div_cancel₀ _ p0.ne',show 1-(l-a)/l=a/l by field_simp;ring,← mul_div_assoc,
    div_le_div_iff_of_pos_right p0] at s
  exact sub_le_iff_le_add'.mp ((le_div_iff₀ r).mpr s)

end
end EpsNets3D.Transversals.Records.Large
