module

public import EpsNetsAnalysis.Transversals.Remaining.RampBenchmark

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def floorRay (a x : ℝ) := max 0 (a-x)

theorem ray_ct (a : ℝ) : Continuous (floorRay a) := by unfold floorRay;fun_prop

theorem bench_ray (m : z ∈ Set.Icc (0:ℝ) 1) :
    bench (floorRay z) = areaCap z := by
  let F := fun x => scale3 x * floorRay z x
  have c : Continuous F := scale3_ct.mul (ray_ct _)
  have a : (∫ x in z..1, F x) = 0 := by
    refine Eq.trans ?_ (intervalIntegral.integral_zero (a:=z) (b:=1) (E:=ℝ) (μ:=volume))
    apply intervalIntegral.integral_congr
    rw [Set.uIcc_of_le m.2]
    intro x p
    simp [F,floorRay,max_eq_left (sub_nonpos.mpr p.1)]
  have b : (∫ x in (0:ℝ)..z, F x) =
      zeroth (fun x => (12*z)*x^1 + (-12*(z+1))*x^2 + 12*x^3) z := by
    apply intervalIntegral.integral_congr
    rw [Set.uIcc_of_le m.1]
    intro x p
    simp only [F,scale3,floorRay,max_eq_right (sub_nonneg.mpr p.2)]
    ring
  have h (a : ℝ) (k : ℕ) : Continuous (fun x : ℝ => a*x^k) := by fun_prop
  change (∫ x in (0:ℝ)..1, F x) = _
  rw [← intervalIntegral.integral_add_adjacent_intervals (c.intervalIntegrable 0 z)
    (c.intervalIntegrable z 1),a,b,add_zero,zeroth_add (f:=fun x : ℝ => (12*z)*x^1 + (-12*(z+1))*x^2)
    ((h _ _).add (h _ _)) (h _ _),zeroth_add (h _ _) (h _ _)]
  simp only [zeroth_scale,zeroth_pow,areaCap]
  push_cast
  ring

def mark (n j : ℕ) (x : ℝ) := gate (j+1) (n*x)

theorem mark_ct (n j : ℕ) : Continuous (mark n j) := by unfold mark gate;fun_prop
theorem mark_nn (n j : ℕ) (x : ℝ) : 0 ≤ mark n j x :=
  le_min zero_le_one (le_max_left ..)

theorem mark_ray {n : ℕ} (h : 0 < n) (j : ℕ) (x : ℝ) :
    mark n j x = (n:ℝ)*floorRay (((j+1:ℕ):ℝ)/n) x + (-(n:ℝ))*floorRay ((j:ℝ)/n) x := by
  have p : (0:ℝ) < n := by positivity
  have e (b : ℝ) : (n:ℝ)*floorRay (b/n) x = max 0 (b-n*x) := by
    rw [floorRay,mul_max_of_nonneg _ _ p.le,mul_zero,mul_sub,mul_div_cancel₀ _ p.ne']
  rw [neg_mul,e,e,mark,gate,Nat.cast_add,Nat.cast_one]
  rcases le_total (n*x) (j:ℝ) with a|a
  · rw [max_eq_right (show 0 ≤ (j:ℝ)+1-n*x by linarith),max_eq_right (sub_nonneg.mpr a),
      min_eq_left (by linarith)]
    ring
  rw [max_eq_left (sub_nonpos.mpr a),neg_zero,add_zero,min_eq_right (max_le zero_le_one (by linarith))]

end
end EpsNets3D.Transversals.Records
