module

public import EpsNetsAnalysis.Transversals.Clones.Pairing

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

theorem p_cont (h : 0 < x) : ContinuousAt P x := by
  unfold P
  fun_prop (disch := exact h.ne')

theorem u_cont (h : 0 < x) : ContinuousAt U x := by
  let f (y : ℝ) : Fin 2 → ℝ := ![y/P y,y⁻¹/P y]
  have b : ContinuousAt f x := by
    apply continuousAt_pi.mpr
    intro i
    fin_cases i <;> simp [f]
    · exact continuousAt_id.div (p_cont h) (P_pos h).ne'
    exact (continuousAt_id.inv₀ h.ne').div (p_cont h) (P_pos h).ne'
  exact (PiLp.continuous_toLp 2 (fun _ : Fin 2 => ℝ)).continuousAt.comp b

theorem t_cont (h : 0 < x) : ContinuousAt T x := by
  let f (y : ℝ) : Fin 2 → ℝ := ![y⁻¹/4,y/4]
  have b : ContinuousAt f x := by
    apply continuousAt_pi.mpr
    intro i
    fin_cases i <;> simp [f] <;> fun_prop (disch := exact h.ne')
  exact (PiLp.continuous_toLp 2 (fun _ : Fin 2 => ℝ)).continuousAt.comp b

theorem critical (e : 1 < ρ) : ∃ x, 0 < x ∧ 4 < P x ∧ P x < 4*ρ := by
  let y := 2*ρ+2
  have a : 1 ≤ y := by unfold y;linarith
  have b : ContinuousOn P (Set.Icc 1 y) :=
    fun z g => (p_cont (show 0 < z by linarith [g.1])).continuousWithinAt
  have r : y ∈ Set.Icc (P 1) (P y) := by
    refine ⟨?_,?_⟩
    · simp [P,y];linarith
    unfold P
    nlinarith [sq_nonneg (y⁻¹)]
  obtain ⟨x,v,g⟩ := intermediate_value_Icc a b r
  unfold y at g
  exact ⟨x,by linarith [v.1],by linarith,by linarith⟩

end
end EpsNets3D.Transversals.Clone
