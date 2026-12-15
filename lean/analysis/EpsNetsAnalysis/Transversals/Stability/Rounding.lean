module

public import EpsNetsAnalysis.Transversals.Stability.Transfer
public import EpsNetsAnalysis.Transversals.Stability.Maximal
public import EpsNetsAnalysis.Transversals.Stability.Estimate

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {I : Type} {d : ℕ} {v : I → Space d} {S : Finset I}


variable [Fintype I] {δ : ℝ} {w : I → Space d}

/-- 最差方阵的行下界控制舍入误差，统一覆盖所有后续删点。 -/
theorem rounding {J : Type} (h : 0 < d) (n : d+1 ≤ Fintype.card I)
    (p : 0 < δ) (z : δ ≤ 1) (a : ∀ i, ‖v i‖ ≤ 1)
    (g : ∀ T : Finset (Option I), T.card = d+2 →
      ∀ x, ∃ i ∈ T, δ * ‖x‖ ≤ |lifted v i x|)
    (e : ∀ i, ‖w i - v i‖ ≤ δ/10) (u : J ↪ I) (T : Finset J) :
    OpenTrace (v ∘ u) T ↔ OpenTrace (w ∘ u) T := by
  let P : Set.Icc (0:ℝ) 1 → I → Space d := fun t i => v i + (t:ℝ) • (w i-v i)
  have c (i) : Continuous (fun t => P t i) := by unfold P;fun_prop
  have r (t) (i) : ‖P t i - v i‖ ≤ δ/10 := by
    simp only [P,add_sub_cancel_left,norm_smul,Real.norm_eq_abs,abs_of_nonneg t.property.1]
    exact (mul_le_of_le_one_left (by positivity) t.property.2).trans (e i)
  have f (t) : Free (lifted (P t)) := by
    have l : Module.finrank ℝ (Coeff d) = d+2 := by
      simp [Coeff,Nav.Space,Module.finrank_prod]
    apply Free.gap p _ _ (move_gap v (P t) a z (r t) p)
    · rw [l,Fintype.card_option]
      omega
    rw [l]
    exact g
  have b := restriction h f c ⟨0,by simp⟩ ⟨1,by simp⟩ u T
  simpa [P,Function.comp_def] using b

end
end EpsNets3D.Transversals.Stability
