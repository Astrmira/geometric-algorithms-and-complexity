module

public import EpsNetsAnalysis.TwoB.SmoothCarrier
public import Mathlib.Analysis.Calculus.ContDiff.Deriv
public import Mathlib.Analysis.Calculus.Deriv.Inv
public import Mathlib.Analysis.Calculus.Deriv.Pow

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Filter Topology
open scoped ContDiff

variable {F : ℝ → ℝ}

theorem flat.differentiable (a : flat F) : Differentiable ℝ F :=
  (contDiff_infty_iff_deriv.mp a.1).1

theorem flat.next (a : flat F) : flat (deriv F) := by
  have s := (contDiff_infty_iff_deriv.mp a.1).2
  refine ⟨s,?_⟩
  have w : Set.Iio (0:ℝ) ⊆ {x : ℝ | deriv F x = 0} := by
    intro x h
    have z : F =ᶠ[𝓝 x] (fun _ => (0:ℝ)) :=
      (gt_mem_nhds h).mono (fun y m => a.2 y (le_of_lt m))
    exact z.deriv_eq.trans (deriv_const x 0)
  have t := closure_minimal w (isClosed_eq s.continuous continuous_const)
  rw [closure_Iio] at t
  exact fun x m => t m

theorem flat.all_zero (a : flat F) (n : ℕ) : (deriv^[n] F) 0 = 0 := by
  have p : flat (deriv^[n] F) := by
    induction n with
    | zero => exact a
    | succ n ih => rw [Function.iterate_succ_apply']; exact ih.next
  exact p.2 0 le_rfl

def piece (k s : ℝ) := (1+k*s-s^2)/denom s

theorem piece_smooth (k : ℝ) : ContDiff ℝ ∞ (piece k) := by
  unfold piece
  exact ContDiff.div (by fun_prop) (show ContDiff ℝ ∞ denom by unfold denom; fun_prop)
    (fun s => (dpos s).ne')

theorem piece_deriv (k : ℝ) :
    deriv (piece k) = fun s => (k-4*s-k*s^2)/denom s ^ 2 := by
  funext s
  have t := hasDerivAt_id' s
  have n := (((t.const_mul k).const_add (1:ℝ)).sub (t.fun_pow 2))
  have d := (t.fun_pow 2).const_add (1:ℝ)
  have e := (n.fun_div d (dpos s).ne').deriv
  refine e.trans ?_
  unfold denom
  norm_num
  ring

theorem piece_zero (k : ℝ) : deriv (piece k) 0 = k := by
  rw [piece_deriv]
  simp [denom]

theorem piece_two (k : ℝ) : deriv (deriv (piece k)) 0 = -4 := by
  rw [piece_deriv]
  have t := hasDerivAt_id' (0:ℝ)
  have n := ((t.const_mul (4:ℝ)).const_sub k).sub ((t.fun_pow 2).const_mul k)
  have d := ((t.fun_pow 2).const_add (1:ℝ)).fun_pow 2
  have e := (n.fun_div d (pow_ne_zero 2 (dpos 0).ne')).deriv
  refine e.trans ?_
  norm_num

theorem piece_x : X = piece 2 := rfl
theorem piece_y : Y = piece (-2) := by
  funext s
  unfold piece Y
  ring

end
end EpsNets3D.TwoB.Patch
