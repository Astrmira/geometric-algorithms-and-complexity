module

public import EpsNetsAnalysis.Transversals.Remaining.MomChoose

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

open IntervalCheck

def scale3 (x : ℝ) := 12*x*(1-x)
def bench (f : ℝ → ℝ) := zeroth (fun x => scale3 x*f x) 1

theorem scale3_ct : Continuous scale3 := by unfold scale3;fun_prop
theorem scale3_nn {x : ℝ} (m : x ∈ Set.Icc (0:ℝ) 1) : 0 ≤ scale3 x :=
  mul_nonneg (mul_nonneg (by norm_num) m.1) (sub_nonneg.mpr m.2)

theorem bench_le (c : Continuous f) (d : Continuous g) (m : ∀ x ∈ Set.Icc (0:ℝ) 1, f x ≤ g x) :
    bench f ≤ bench g :=
  intervalIntegral.integral_mono_on zero_le_one
    ((scale3_ct.mul c).intervalIntegrable _ _) ((scale3_ct.mul d).intervalIntegrable _ _)
    (fun _ e => mul_le_mul_of_nonneg_left (m _ e) (scale3_nn e))

theorem bench_add (c : Continuous f) (d : Continuous g) :
    bench (fun x => f x+g x) = bench f + bench g := by
  simp only [bench,mul_add]
  exact zeroth_add (scale3_ct.mul c) (scale3_ct.mul d) 1

theorem bench_scale (a : ℝ) (f : ℝ → ℝ) :
    bench (fun x => a*f x) = a*bench f := by
  simp only [bench,mul_left_comm (scale3 _) a,zeroth_scale]

theorem bench_one : bench (fun _ => 1) = 2 := by
  have h (x : ℝ) : scale3 x * 1 = 12*kernelPower 1 1 x := by simp [scale3,kernelPower,mul_assoc]
  unfold bench
  simp_rw [h]
  rw [zeroth_scale]
  change 12*eulerMass 1 1 = _
  rw [euler_mass]
  norm_num [factR,Nat.factorial]

theorem bench_basis (d i : ℕ) (e : i ≤ d) :
    ((d+3).choose 3:ℝ)*bench (basis d i) = (cap (d+3) i:ℝ) := by
  obtain ⟨k,rfl⟩ := Nat.exists_eq_add_of_le e
  have a (x : ℝ) : scale3 x * basis (i+k) i x =
      (12*((i+k).choose i:ℝ))*kernelPower (i+1) (k+1) x := by
    simp only [scale3,basis,kernelPower,Nat.add_sub_cancel_left]
    ring
  have r : bench (basis (i+k) i) = (12*((i+k).choose i:ℝ))*eulerMass (i+1) (k+1) := by
    unfold bench
    simp_rw [a]
    rw [zeroth_scale]
    rfl
  rw [r,euler_mass,chooseR _ _ (i+k) (by omega),chooseR _ _ k rfl,
    factR_step i,factR_step k,show i+1+(k+1)+1 = i+k+3 by omega,
    show factR 3 = 6 by norm_num [factR,Nat.factorial],cap,show i+k+3-i-2 = k+1 by omega]
  push_cast
  have := factR_pos (i+k+3)
  have := factR_pos i
  have := factR_pos k
  have := factR_pos (i+k)
  field_simp
  ring

end
end EpsNets3D.Transversals.Records
