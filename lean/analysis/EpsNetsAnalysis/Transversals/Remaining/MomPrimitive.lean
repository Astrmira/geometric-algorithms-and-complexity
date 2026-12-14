module

public import EpsNetsAnalysis.Transversals.Remaining.RecordLaw
public import Mathlib.MeasureTheory.Integral.IntervalIntegral.FundThmCalculus

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def zeroth (f : ℝ → ℝ) (z : ℝ) := ∫ x in (0:ℝ)..z, f x
def first (f : ℝ → ℝ) (z : ℝ) := zeroth (fun x => x*f x) z
def wedge (f : ℝ → ℝ) (z : ℝ) := z*zeroth f z - first f z

theorem zeroth_ct (c : Continuous f) : Continuous (zeroth f) := by
  apply continuous_iff_continuousAt.mpr
  intro x
  exact (intervalIntegral.integral_hasDerivAt_right (c.intervalIntegrable 0 x)
    c.stronglyMeasurable.stronglyMeasurableAtFilter c.continuousAt).continuousAt

theorem first_ct (c : Continuous f) : Continuous (first f) :=
  zeroth_ct (continuous_id.mul c)

theorem zeroth_add (c : Continuous f) (d : Continuous g) (z : ℝ) :
    zeroth (fun x => f x + g x) z = zeroth f z + zeroth g z :=
  intervalIntegral.integral_add (c.intervalIntegrable _ _) (d.intervalIntegrable _ _)

theorem zeroth_scale (a : ℝ) (f : ℝ → ℝ) (z : ℝ) :
    zeroth (fun x => a * f x) z = a * zeroth f z := intervalIntegral.integral_const_mul _ _

theorem first_add (c : Continuous f) (d : Continuous g) (z : ℝ) :
    first (fun x => f x + g x) z = first f z + first g z := by
  simp only [first,mul_add]
  exact zeroth_add (continuous_id.mul c) (continuous_id.mul d) z

theorem first_scale (a : ℝ) (f : ℝ → ℝ) (z : ℝ) :
    first (fun x => a * f x) z = a * first f z := by
  simp only [first,mul_left_comm _ a,zeroth_scale]

theorem wedge_eq (c : Continuous f) (z : ℝ) :
    wedge f z = ∫ x in (0:ℝ)..z, (z-x)*f x := by
  simp only [wedge,first,zeroth,sub_mul]
  rw [intervalIntegral.integral_sub (f:=fun x => z*f x) (g:=fun x => x*f x) ((continuous_const.mul c).intervalIntegrable _ _)
    ((continuous_id.mul c).intervalIntegrable _ _),intervalIntegral.integral_const_mul]

theorem zeroth_nn (h : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x) (b : z ∈ Set.Icc (0:ℝ) 1) :
    0 ≤ zeroth f z := intervalIntegral.integral_nonneg b.1
  fun x l => h x ⟨l.1,l.2.trans b.2⟩

theorem wedge_nn (c : Continuous f) (h : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x)
    (b : z ∈ Set.Icc (0:ℝ) 1) : 0 ≤ wedge f z := by
  rw [wedge_eq c]
  exact intervalIntegral.integral_nonneg b.1
    fun x l => mul_nonneg (sub_nonneg.mpr l.2) (h x ⟨l.1,l.2.trans b.2⟩)

theorem wedge_grows (c : Continuous f) (h : ∀ x ∈ Set.Icc (0:ℝ) 1, 0 ≤ f x)
    (lo : 0 ≤ q) (b : z ∈ Set.Icc (0:ℝ) 1) (hi : q ≤ z) : wedge f q ≤ wedge f z := by
  rw [wedge_eq c,wedge_eq c]
  have a (u : ℝ) : Continuous (fun x => (u-x)*f x) := by fun_prop
  rw [← intervalIntegral.integral_add_adjacent_intervals ((a z).intervalIntegrable 0 q)
    ((a z).intervalIntegrable q z)]
  refine le_add_of_le_of_nonneg (intervalIntegral.integral_mono_on lo
    ((a q).intervalIntegrable _ _) ((a z).intervalIntegrable _ _) fun x l => ?_)
    (intervalIntegral.integral_nonneg hi fun x l => ?_)
  · exact mul_le_mul_of_nonneg_right (sub_le_sub_right hi _) (h x ⟨l.1,l.2.trans (hi.trans b.2)⟩)
  exact mul_nonneg (sub_nonneg.mpr l.2) (h x ⟨lo.trans l.1,l.2.trans b.2⟩)

end
end EpsNets3D.Transversals.Records
