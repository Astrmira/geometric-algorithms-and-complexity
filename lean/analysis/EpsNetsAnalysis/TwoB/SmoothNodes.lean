module

public import EpsNetsAnalysis.TwoB.CircleLower
public import Mathlib.Analysis.Calculus.BumpFunction.InnerProduct
public import Mathlib.Analysis.Calculus.SmoothSeries

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff

variable {I : Type} [Fintype I] {a b : ℝ} {x : I → ℝ}

theorem isolated_node (hx : Function.Injective x) (w : ∀ i, x i ∈ Set.Ioo a b) (i : I) :
    ∃ f : ContDiffBump (x i), (∀ j, j ≠ i → f (x j) = 0) ∧
      ∀ t, t ∉ Set.Ioo a b → f t = 0 := by
  have u : Tendsto id (𝓝[>] (0:ℝ)) (𝓝 (0:ℝ)) := tendsto_nhdsWithin_of_tendsto_nhds
    tendsto_id
  have h : ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ j, j ≠ i → r < dist (x j) (x i) := by
    refine eventually_all.mpr fun j => ?_
    by_cases e : j = i
    · exact Eventually.of_forall fun _ l => (l e).elim
    exact (u.eventually_lt_const (dist_pos.mpr (hx.ne e))).mono fun _ k _ => k
  have d : ∀ᶠ r in 𝓝[>] (0:ℝ), 0 < r := self_mem_nhdsWithin
  have l := u.eventually_lt_const (sub_pos.mpr (w i).1)
  have m := u.eventually_lt_const (sub_pos.mpr (w i).2)
  obtain ⟨r,p,y,q,z⟩ := (d.and (h.and (l.and m))).exists
  change r < _ at q z
  let f : ContDiffBump (x i) := ⟨r/2,r,by positivity,by linarith⟩
  refine ⟨f, fun j e => f.zero_of_le_dist (y j e).le,fun t n => f.zero_of_le_dist ?_⟩
  change r ≤ dist t (x i)
  rw [Real.dist_eq]
  by_contra! c
  obtain ⟨c,d⟩ := abs_lt.mp c
  exact n ⟨by linarith, by linarith⟩

/-- 在给定开区间内光滑插值，区间外恒为零。 -/
theorem interpolate (hx : Function.Injective x) (w : ∀ i, x i ∈ Set.Ioo a b) (y : I → ℝ) :
    ∃ g : ℝ → ℝ, ContDiff ℝ ∞ g ∧ (∀ t, t ∉ Set.Ioo a b → g t = 0) ∧
      ∀ i, g (x i) = y i := by
  choose f at_nodes outside using isolated_node hx w
  refine ⟨fun t => ∑ i, y i * f i t, ContDiff.sum (fun i _ => ?_), ?_, ?_⟩
  · exact contDiff_const.mul (f i).contDiff
  · intro t h
    exact sum_eq_zero fun i _ => by rw [outside i t h,mul_zero]
  intro i
  change ∑ j, y j * f j (x i) = y i
  rw [sum_eq_single i]
  · rw [(f i).one_of_mem_closedBall (Metric.mem_closedBall_self (f i).rIn_pos.le),mul_one]
  · exact fun j _ h => by rw [at_nodes j i h.symm,mul_zero]
  · simp

def localProperty (P : (ℝ → ℝ) → Prop) (a b : ℝ) :=
  ∃ g : ℝ → ℝ, ContDiff ℝ ∞ g ∧ (∀ t, t ∉ Set.Ioo a b → g t = 0) ∧
    ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ F : ℝ → ℝ, Set.EqOn F (r • g) (Set.Ioo a b) → P F

theorem bound_derivative (g : ℝ → ℝ) (h : ContDiff ℝ ∞ g) (c : HasCompactSupport g)
    (k : ℕ) : ∃ B : ℝ, ∀ x, ‖iteratedFDeriv ℝ k g x‖ ≤ B := by
  have w : BddAbove (Set.range fun x => ‖iteratedFDeriv ℝ k g x‖) := by
    apply (h.continuous_iteratedFDeriv (mod_cast le_top)).norm.bddAbove_range_of_hasCompactSupport
    apply HasCompactSupport.comp_left _ norm_zero
    exact c.iteratedFDeriv k
  obtain ⟨B,d⟩ := w
  exact ⟨B, fun _ => d (Set.mem_range_self _)⟩

theorem scale_derivatives (g : ℝ → ℝ) (h : ContDiff ℝ ∞ g) (c : HasCompactSupport g)
    (n : ℕ) {δ : ℝ} (b : 0 < δ) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ k : Fin (n+1), ∀ x, ‖iteratedFDeriv ℝ k.val (r • g) x‖ ≤ δ := by
  refine eventually_all.mpr fun k => ?_
  obtain ⟨B,q⟩ := bound_derivative g h c k
  have d := near0 (f := fun r => ‖r‖*B) (by fun_prop) (show ‖(0:ℝ)‖*B = 0 by simp)
  filter_upwards [d.eventually_lt_const b] with r u
  intro x
  rw [iteratedFDeriv_const_smul_apply, norm_smul]
  · exact le_trans (mul_le_mul_of_nonneg_left (q x) (norm_nonneg r)) u.le
  · exact h.contDiffAt.of_le (mod_cast le_top)

end
end EpsNets3D.TwoB.Patch
