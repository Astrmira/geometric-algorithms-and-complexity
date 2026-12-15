module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset Real

variable {u v C c h : ℝ} {b : ℝ → ℝ}

-- 不要求误差预算单调。先固定表和表上的常数，再选择与预算相容的尺度。
theorem realize (hu : 0 < u) (hc : 0 < c) (hC : 0 < C) (hh : 0 < h)
    (hf : ¬ Moduli.dominated b (fun t => t^(v/u))) :
    ∃ γ σ : ℝ, 0 < γ ∧ γ ≤ 1 ∧ 0 < σ ∧ σ < h ∧
      γ = c*σ^u ∧ C*σ^v ≤ b γ := by
  unfold Moduli.dominated at hf
  push Not at hf
  obtain ⟨γ,hγ,hb,he⟩ := hf (C/c^(v/u)) (min 1 (c*(h/2)^u)) (by positivity)
    (by positivity)
  let σ := (γ/c)^(u⁻¹)
  have hσ : 0 < σ := by unfold σ; positivity
  have hu' : σ^u = γ/c := rpow_inv_rpow (by positivity) hu.ne'
  have hl : σ^u ≤ (h/2)^u := by
    rw [hu']
    exact (div_le_iff₀ hc).mpr (by linarith only [(le_min_iff.mp hb).2])
  have hs : σ < h :=
    ((rpow_le_rpow_iff hσ.le (by positivity) hu).mp hl).trans_lt (half_lt_self hh)
  refine ⟨γ,σ,hγ,(le_min_iff.mp hb).1,hσ,hs,?_,?_⟩
  · rw [hu']
    field_simp
  have ht : σ^v = γ^(v/u)/c^(v/u) := by
    rw [← div_rpow hγ.le hc.le, ← hu',← rpow_mul hσ.le,
      show u*(v/u) = v by field_simp]
  rw [ht]
  exact le_trans (by apply le_of_eq; ring) he.le

end
end EpsNets3D.Transversals.Scroll
