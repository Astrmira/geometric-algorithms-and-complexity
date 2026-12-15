module

public import EpsNetsAnalysis.Transversals.Proof17.Stream

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {a b r d : ℝ} {F : ℝ → ℝ → ℝ}

theorem tail_deriv (x z : ℝ) (f : ℝ → ℝ) :
    HasDerivAt (fun l => -tailAt l f z) (stream f x z) x := by
  by_cases u : z = 0
  · subst z
    simp [tailAt,stream,profileAt,arm,bend,first,zeroth]
    exact hasDerivAt_const x 0
  have w := (((hasDerivAt_id' x).neg.mul_const z).exp).div_const (z^3)
  convert (w.fun_mul (part_deriv x z f)).neg using 1
  · rfl
  simp only [Pi.neg_apply,stream,profileAt,part,tailP]
  field_simp
  ring

theorem evaluate_total (a b z : ℝ) (f : ℝ → ℝ) :
    streamSum a b f z = tailAt a f z - tailAt b f z := by
  have c : Continuous (fun l => stream f l z) := by unfold stream profileAt;fun_prop
  rw [streamSum,intervalIntegral.integral_eq_sub_of_hasDerivAt
    (fun x _ => tail_deriv x z f) (c.intervalIntegrable _ _)]
  ring

def slab (b z : ℝ) :=
  crest startL z + startL/4 * profileAt startL f0 z +
  streamSum startL splitL f1 z + streamSum splitL b f2 z

theorem slab_to_roof (v : splitL ≤ b) (z : ℝ) (y : 0 ≤ z) : slab b z ≤ roof z := by
  have t := tail_nn window2.1 y (split_pos.le.trans v)
  rw [slab,evaluate_total,evaluate_total]
  refine le_trans ?_ (dominated y)
  unfold target
  linarith only [t]

theorem slab_mean (h : Supported μ) (q b : ℝ) :
    mean μ q (slab b) =
      mean μ q (crest startL) + startL/4*mean μ q (profileAt startL f0) +
      mean μ q (streamSum startL splitL f1) + mean μ q (streamSum splitL b f2) := by
  have a : Continuous (crest startL) := by unfold crest;fun_prop
  have y := (profile_ct startL window0.1.1).const_mul (startL/4)
  have w := total_ct startL splitL window1.1.1
  have u := total_ct splitL b window2.1.1
  unfold slab
  rw [mean_add h ((a.fun_add y).fun_add w) u,mean_add h (a.fun_add y) w,
    mean_add h a y,mean_scale]

theorem slab_ct (b : ℝ) : Continuous (slab b) := by
  have a : Continuous (crest startL) := by unfold crest;fun_prop
  exact ((a.fun_add ((profile_ct startL window0.1.1).const_mul (startL/4))).fun_add
    (total_ct startL splitL window1.1.1)).fun_add (total_ct splitL b window2.1.1)

end
end EpsNets3D.Transversals.Records.Large
