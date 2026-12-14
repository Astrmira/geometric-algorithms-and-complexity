module

public import EpsNetsAnalysis.Transversals.Remaining.MomPower

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def hinge (a x : ℝ) := max 0 (x-a)
theorem hinge_ct (a : ℝ) : Continuous (hinge a) := by unfold hinge;fun_prop

theorem hinge_integral {a : ℝ} (p : 0 ≤ a) (l : 0 ≤ z) (c : Continuous f) :
    (∫ x in (0:ℝ)..z, f x*hinge a x) = ∫ x in a..max a z, f x*(x-a) := by
  have zero (v : ℝ) (h : 0 ≤ v) (e : v ≤ a) :
      (∫ x in (0:ℝ)..v, f x*hinge a x) = 0 := by
    refine Eq.trans ?_ (intervalIntegral.integral_zero (a:=(0:ℝ)) (b:=v) (E:=ℝ) (μ:=volume))
    apply intervalIntegral.integral_congr
    rw [Set.uIcc_of_le h]
    intro x r
    simp [hinge,max_eq_left (sub_nonpos.mpr (r.2.trans e))]
  rcases le_total a z with m|m
  · have w : Continuous (fun x => f x*hinge a x) := c.mul (hinge_ct a)
    rw [max_eq_right m,← intervalIntegral.integral_add_adjacent_intervals
      (w.intervalIntegrable 0 a) (w.intervalIntegrable a z),zero a p le_rfl,zero_add]
    apply intervalIntegral.integral_congr
    rw [Set.uIcc_of_le m]
    intro x r
    simp only [hinge,max_eq_right (sub_nonneg.mpr r.1)]
  rw [zero _ l m,max_eq_left m,intervalIntegral.integral_same]

theorem zeroth_hinge {a : ℝ} (p : 0 ≤ a) (l : 0 ≤ z) :
    zeroth (hinge a) z = (hinge a z)^2/2 := by
  have r := hinge_integral p l (continuous_const (y:=(1:ℝ)))
  simp only [one_mul] at r
  have h : max a z = a + hinge a z := by
    unfold hinge
    rw [add_max,add_zero,add_sub_cancel]
  rw [zeroth,r,intervalIntegral.integral_sub (f:=fun x : ℝ => x)
    (g:=fun _ => a) (continuous_id.intervalIntegrable _ _) (continuous_const.intervalIntegrable _ _)]
  simp [h]
  ring

theorem first_hinge {a : ℝ} (p : 0 ≤ a) (l : 0 ≤ z) :
    first (hinge a) z = a*(hinge a z)^2/2 + (hinge a z)^3/3 := by
  have r := hinge_integral p l (f:=fun x => x) continuous_id
  have h : max a z = a + hinge a z := by
    unfold hinge
    rw [add_max,add_zero,add_sub_cancel]
  rw [first,zeroth,r]
  simp_rw [fun x : ℝ => show x*(x-a) = x^2-x*a by ring]
  rw [intervalIntegral.integral_sub (f:=fun x : ℝ => x^2) (g:=fun x => x*a)
    ((continuous_id.pow 2).intervalIntegrable _ _)
    ((continuous_id.mul continuous_const).intervalIntegrable _ _)]
  simp [h]
  ring

end
end EpsNets3D.Transversals.Records
