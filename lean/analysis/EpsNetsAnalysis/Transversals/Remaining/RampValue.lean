module

public import EpsNetsAnalysis.Transversals.Remaining.RampGate

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

theorem bench_mark {n j : ℕ} (h : j < n) :
    bench (mark n j) = n*(areaCap ((j+1:ℕ)/(n:ℝ))-areaCap ((j:ℝ)/n)) := by
  have pos : 0 < n := by omega
  have e (i : ℕ) (k : i ≤ n) : (i:ℝ)/n ∈ Set.Icc (0:ℝ) 1 :=
    ⟨by positivity,(div_le_one (by positivity)).mpr (by exact_mod_cast k)⟩
  rw [funext (mark_ray pos j)]
  rw [bench_add (f:= fun x => (n:ℝ)*floorRay (((j+1:ℕ):ℝ)/n) x)
    (g:=fun x => (-(n:ℝ))*floorRay ((j:ℝ)/n) x) (continuous_const.mul (ray_ct _))
    (continuous_const.mul (ray_ct _)),bench_scale,bench_scale,bench_ray (e (j+1) h),
    bench_ray (e j h.le)]
  ring

theorem mark_antitone (n j : ℕ) : Antitone (mark n j) := by
  intro x y e
  exact min_le_min le_rfl (max_le_max le_rfl (sub_le_sub_left
    (mul_le_mul_of_nonneg_left e (Nat.cast_nonneg _)) _))

theorem mark_zero {n j : ℕ} (a : 2*(n/2) = n) (h : j < n/2) (b : 1/2 ≤ z) :
    mark n j z = 0 := by
  have e : (((j+1:ℕ):ℝ)) ≤ (n:ℝ)*z := by
    have w : 2 * (((j+1:ℕ):ℝ)) ≤ (n:ℝ) := by
      exact_mod_cast (show 2*(j+1) ≤ n by omega)
    nlinarith [show (0:ℝ) ≤ n by positivity]
  rw [mark,gate,max_eq_left (sub_nonpos.mpr e),min_eq_right zero_le_one]

theorem bench_offset (c : Continuous f) (a : ℝ) :
    bench (fun z => f z+a) = bench f + 2*a := by
  rw [bench_add c continuous_const]
  have h := bench_scale a (fun _ => 1)
  rw [bench_one] at h
  simp only [mul_one] at h
  rw [h,mul_comm]

end
end EpsNets3D.Transversals.Records
