module

public import EpsNetsAnalysis.Transversals.Remaining.MomBulk
public import EpsNetsAnalysis.Transversals.Remaining.TentHinge

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def ending (t : ℕ) (z : ℝ) :=
  2/(((t:ℝ)+1)*(t+2)*(t+3))*z^(t+3)*(1-(t:ℝ)*z/(t+4))

theorem bulk_reverse (t : ℕ) (z : ℝ) :
    zeroth (fun u => density t (1-u)*(z-u)) z = ending t z := by
  let A := ((t:ℝ)+2)*z
  let B := -((t:ℝ)+2+t*z)
  have eq (u : ℝ) : density t (1-u)*(z-u) = 2/(((t:ℝ)+1)*(t+2)) *
      (A*u^(t+1)+B*u^(t+2)+(t:ℝ)*u^(t+3)) := by
    unfold density A B
    rw [sub_sub_cancel]
    ring
  have h (a : ℝ) (k : ℕ) : Continuous (fun x : ℝ => a*x^k) := by fun_prop
  simp_rw [eq]
  rw [zeroth_scale,zeroth_add (f:=fun u : ℝ => A*u^(t+1)+B*u^(t+2))
    ((h _ _).add (h _ _)) (h _ _),zeroth_add (h _ _) (h _ _)]
  simp only [zeroth_scale,zeroth_pow]
  unfold A B ending
  push_cast
  rw [show (t:ℝ)+1+1 = t+2 by ring,show (t:ℝ)+2+1 = t+3 by ring,
    show (t:ℝ)+3+1 = t+4 by ring]
  field_simp
  ring

theorem bulk_hinge (t : ℕ) {a : ℝ} (l : 0 ≤ a) (h : a ≤ 1) :
    bulk t (hinge a) = ending t (1-a) := by
  let F := fun u : ℝ => density t (1-u)*((1-a)-u)
  have e (x : ℝ) : density t x*(x-a) = F (1-x) := by
    unfold F
    rw [sub_sub_cancel]
    ring
  rw [bulk,zeroth,hinge_integral l zero_le_one (density_ct t),max_eq_right h]
  simp_rw [e]
  rw [intervalIntegral.integral_comp_sub_left F,sub_self]
  exact bulk_reverse _ _

end
end EpsNets3D.Transversals.Records
