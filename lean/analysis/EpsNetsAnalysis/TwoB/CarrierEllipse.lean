module

public import EpsNetsAnalysis.TwoB.CarrierNet
public import Mathlib.Tactic.FinCases

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

variable {x y : ℝ → ℝ} {a b : ℝ}

abbrev Wt := Fin 5 → ℝ

def basis (x y : ℝ → ℝ) : Fin 5 → ℝ → ℝ :=
  ![fun t => (x t)^2,fun t => (y t)^2,x,y,fun _ => 1]

theorem eval_form (x y : ℝ → ℝ) (w : Wt) (t : ℝ) :
    form (basis x y) w t = w 0 * (x t)^2 + w 1 * (y t)^2 +
      w 2 * x t + w 3 * y t + w 4 := by
  simp [form,basis,Fin.sum_univ_succ]
  ring

def weights (E : Ell) : Wt :=
  ![1/E.a^2,1/E.b^2,-2*E.cx/E.a^2,-2*E.cy/E.b^2,E.cx^2/E.a^2+E.cy^2/E.b^2-1]

theorem weights_level (E : Ell) : form (basis x y) (weights E) = level x y E := by
  funext t
  rw [eval_form]
  simp [weights,level,radialSq,div_pow]
  ring

theorem basis_analytic (m : AnalyticOnNhd ℝ x (Set.Icc a b)) (n : AnalyticOnNhd ℝ y (Set.Icc a b)) :
    ∀ i, AnalyticOnNhd ℝ (basis x y i) (Set.Icc a b) := by
  intro i
  fin_cases i <;> simp [basis] <;> fun_prop

theorem basis_smooth (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) :
    ∀ i, ContDiff ℝ ∞ (basis x y i) := by
  intro i
  fin_cases i <;> simp [basis] <;> fun_prop

/-- 任一固定紧实解析参数弧均有线性强网。查询的轴比、位置和尺度不受限制。 -/
theorem analytic_linear (m : AnalyticOnNhd ℝ x (Set.Icc a b)) (n : AnalyticOnNhd ℝ y (Set.Icc a b)) :
    linear x y (Set.Icc a b) (fun _ => True) := by
  obtain ⟨D,d⟩ := analytic_bound (basis_analytic m n)
  refine cuts_linear (D := D) (by infer_instance) m.continuousOn n.continuousOn ?_
    (fun _ _ _ _ => trivial)
  intro E _ h
  obtain ⟨t,q,z⟩ := h
  have k : weights E ∉ vanish (Set.Icc a b) (basis x y) := by
    intro w
    have v := (mem_vanish _).mp w t q
    rw [weights_level] at v
    exact z.ne v
  rw [← weights_level]
  exact d _ k

end
end EpsNets3D.TwoB.Carrier
