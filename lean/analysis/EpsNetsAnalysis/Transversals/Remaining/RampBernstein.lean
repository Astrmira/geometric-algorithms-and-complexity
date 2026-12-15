module

public import EpsNetsAnalysis.Transversals.Remaining.RampAbel
public import Mathlib.Analysis.SpecialFunctions.Bernstein

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

open IntervalCheck
def smooth (d : ℕ) (f : ℝ → ℝ) (x : ℝ) :=
  ∑ i ∈ range (d+1), f ((i:ℝ)/d) * basis d i x

theorem basis_ct (d i : ℕ) : Continuous (basis d i) := by unfold basis;fun_prop

theorem smooth_ct (d : ℕ) (f : ℝ → ℝ) : Continuous (smooth d f) :=
  continuous_finsetSum _ fun i _ => continuous_const.mul (basis_ct d i)

theorem smooth_eq (d : ℕ) (c : Continuous f) (x : Set.Icc (0:ℝ) 1) :
    smooth d f x = bernsteinApproximation d ⟨fun z => f z.val,
      c.comp continuous_subtype_val⟩ x := by
  rw [bernsteinApproximation.apply,smooth,Finset.sum_range]
  refine sum_congr rfl fun i _ => ?_
  simp only [bernstein_apply,smul_eq_mul,ContinuousMap.coe_mk,bernstein.z,basis]
  ring

theorem smooth_near (c : Continuous f) {δ : ℝ} (p : 0 < δ) :
    ∃ d : ℕ, 0 < d ∧ ∀ x ∈ Set.Icc (0:ℝ) 1, |smooth d f x - f x| < δ := by
  let a : C(Set.Icc (0:ℝ) 1,ℝ) := ⟨fun x => f x.val,c.comp continuous_subtype_val⟩
  have u := bernsteinApproximation_uniform a
  obtain ⟨d,h,v⟩ := ((eventually_gt_atTop 0).and (u.eventually (Metric.ball_mem_nhds a p))).exists
  refine ⟨d,h,fun x l => ?_⟩
  let w : Set.Icc (0:ℝ) 1 := ⟨x,l⟩
  rw [show smooth d f x = bernsteinApproximation d a w from smooth_eq d c w]
  exact lt_of_le_of_lt (show |bernsteinApproximation d a w - a w| ≤ dist (bernsteinApproximation d a) a by
    rw [← Real.dist_eq]
    exact ContinuousMap.dist_apply_le_dist w) v

theorem bench_sum {α : Type} (s : Finset α) (f : α → ℝ → ℝ) (c : ∀ i, Continuous (f i)) :
    bench (fun x => ∑ i ∈ s, f i x) = ∑ i ∈ s, bench (f i) := by
  induction s using Finset.induction_on with
  | empty => simp [bench,zeroth]
  | @insert a s h ih =>
    simp only [sum_insert h]
    rw [bench_add (g:=fun x => ∑ i ∈ s, f i x) (c a)
      (continuous_finsetSum _ fun i _ => c i),ih]

theorem bench_smooth (d : ℕ) (f : ℝ → ℝ) :
    ((d+3).choose 3:ℝ)*bench (smooth d f) =
      ∑ i ∈ range (d+1), f ((i:ℝ)/d) * (cap (d+3) i:ℝ) := by
  unfold smooth
  rw [bench_sum _ (fun (i : ℕ) x => f ((i:ℝ)/d)*basis d i x)
    (fun i => continuous_const.mul (basis_ct d i)),mul_sum]
  refine sum_congr rfl fun i m => ?_
  rw [bench_scale,mul_left_comm,bench_basis d i (Nat.le_of_lt_succ (mem_range.mp m))]

end
end EpsNets3D.Transversals.Records
