module

public import EpsNetsAnalysis.Transversals.Remaining.MomPrimitive
public import Mathlib.Analysis.SpecialFunctions.Integrals.Basic

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

theorem zeroth_pow (r : ℕ) (z : ℝ) :
    zeroth (fun x => x^r) z = z^(r+1)/((r:ℝ)+1) := by
  simp [zeroth]

theorem first_pow (r : ℕ) (z : ℝ) :
    first (fun x => x^r) z = z^(r+2)/((r:ℝ)+2) := by
  simp only [first,← pow_succ',zeroth_pow,Nat.cast_add,Nat.cast_one]
  ring

theorem wedge_pow (r : ℕ) (z : ℝ) :
    wedge (fun x => x^r) z = z^(r+2)/(((r:ℝ)+1)*(r+2)) := by
  rw [wedge,zeroth_pow,first_pow]
  field_simp
  ring

def kernelPower (r k : ℕ) (x : ℝ) := x^r * (1-x)^k
def eulerMass (r k : ℕ) := zeroth (kernelPower r k) 1

theorem power_ct (r k : ℕ) : Continuous (kernelPower r k) := by unfold kernelPower;fun_prop

theorem euler_zero (k : ℕ) : eulerMass 0 k = 1/((k:ℝ)+1) := by
  simp only [eulerMass,zeroth,kernelPower,pow_zero,one_mul]
  rw [intervalIntegral.integral_comp_sub_left (f:=fun x => x^k)]
  simp

theorem euler_step (r k : ℕ) :
    ((k:ℝ)+1) * eulerMass (r+1) k = ((r:ℝ)+1)* eulerMass r (k+1) := by
  let f := fun x => ((r:ℝ)+1) * kernelPower r (k+1) x
  let g := fun x => ((k:ℝ)+1) * kernelPower (r+1) k x
  have a : Continuous f := continuous_const.mul (power_ct ..)
  have b : Continuous g := continuous_const.mul (power_ct ..)
  have d (x : ℝ) : HasDerivAt (kernelPower (r+1) (k+1)) (f x - g x) x := by
    have e := ((hasDerivAt_id' x).pow (r+1)).mul
      (((hasDerivAt_id' x).const_sub (1:ℝ)).pow (k+1))
    unfold kernelPower f g
    convert e using 1
    simp only [kernelPower,Pi.pow_apply,Nat.cast_add,Nat.cast_one,Nat.add_sub_cancel]
    ring
  have v := intervalIntegral.integral_eq_sub_of_hasDerivAt
    (a:=(0:ℝ)) (b:=1) (fun x _ => d x) ((a.sub b).intervalIntegrable _ _)
  change (∫ x in (0:ℝ)..1, f x - g x) = _ at v
  rw [intervalIntegral.integral_sub (a.intervalIntegrable _ _) (b.intervalIntegrable _ _)] at v
  simp only [f,g,intervalIntegral.integral_const_mul] at v
  apply Eq.symm
  apply sub_eq_zero.mp
  refine v.trans ?_
  simp [kernelPower]

def factR (n : ℕ) := (n.factorial:ℝ)
theorem factR_pos (n : ℕ) : 0 < factR n := Nat.cast_pos.mpr (Nat.factorial_pos n)
theorem factR_step (n : ℕ) : factR (n+1) = ((n:ℝ)+1) * factR n := by
  simp [factR,Nat.factorial_succ]

theorem euler_mass (r k : ℕ) :
    eulerMass r k = factR r * factR k / factR (r+k+1) := by
  induction r generalizing k with
  | zero =>
    rw [euler_zero,zero_add,factR_step,show factR 0 = 1 by simp [factR]]
    have := factR_pos k
    field_simp
  | succ r ih =>
    have l := euler_step r k
    rw [ih,factR_step k] at l
    rw [show r.succ+k = r+(k+1) by omega, factR_step r]
    apply (mul_right_injective₀ (show ((k:ℝ)+1) ≠ 0 by positivity))
    dsimp only
    rw [l]
    ring

end
end EpsNets3D.Transversals.Records
