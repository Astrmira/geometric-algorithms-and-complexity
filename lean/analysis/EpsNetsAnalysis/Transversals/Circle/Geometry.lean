module

public import EpsNetsAnalysis.Transversals.Circle.Arc
public import EpsNetsAnalysis.Transversals.Navigation.Euclid
public import Mathlib.Analysis.SpecialFunctions.Complex.Arg
public import Mathlib.Tactic.FinCases

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

open Real

def unit (a : ℝ) : Space 2 := !₂[cos (π/3*a),sin (π/3*a)]

@[simp] theorem unit_norm (a : ℝ) : ‖unit a‖ = 1 := by
  have h : ‖unit a‖^2 = 1 := by
    rw [EuclideanSpace.real_norm_sq_eq,Fin.sum_univ_two]
    simp [unit,cos_sq_add_sin_sq]
  nlinarith [norm_nonneg (unit a)]

theorem parameter {x : Space 2} (a : ‖x‖=1) :
    ∃ y, -3 < y ∧ y ≤ 3 ∧ unit y = x := by
  let z : ℂ := ⟨x 0,x 1⟩
  have b : ‖z‖=1 := by
    have t : ‖z‖^2=1 := by
      rw [Complex.sq_norm,Complex.normSq_mk]
      have e := EuclideanSpace.real_norm_sq_eq x
      rw [a,Fin.sum_univ_two] at e
      simpa [sq] using e.symm
    nlinarith [norm_nonneg z]
  have g := Complex.arg_mem_Ioc z
  have e := pi_pos
  have t := Complex.cos_arg (x:=z) (norm_ne_zero_iff.mp (by rw [b];norm_num))
  have k := Complex.sin_arg z
  rw [b,div_one] at t k
  refine ⟨z.arg*3/π, (lt_div_iff₀ e).mpr (by linarith [g.1]),
    (div_le_iff₀ e).mpr (by linarith [g.2]),?_⟩
  rw [unit,show π/3*(z.arg*3/π) = z.arg by field_simp,t,k]
  ext i
  fin_cases i <;> rfl

theorem unit_inner (a b : ℝ) : inner ℝ (unit a) (unit b) = cos (π/3*arc a b) := by
  rw [PiLp.inner_apply,Fin.sum_univ_two]
  simp only [Real.inner_apply,unit]
  have e : cos (π/3*arc a b) = cos (π/3*b-π/3*a) := by
    unfold arc
    split
    · rw [mul_sub]
    rw [show π/3*(b-a+6) = (π/3*b-π/3*a)+2*π by ring,cos_add_two_pi]
  rw [e,cos_sub]
  simp
  ring

theorem unit_chart (p : I → Space 2) (v : ∀ i, ‖p i‖ = 1) :
    ∃ a : I → ℝ, Chart a ∧ ∀ i, unit (a i) = p i := by
  choose a l h u using fun i => parameter (v i)
  exact ⟨a,fun i j => ⟨by linarith [l j,h i],by linarith [l i,h j]⟩,u⟩

end
end EpsNets3D.Transversals.Circle
