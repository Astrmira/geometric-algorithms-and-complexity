module

public import EpsNetsAnalysis.Transversals.Variance.Average
public import Mathlib.Data.Finset.Sum

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

def score (x : H) (z : H × ℝ) : ℝ := 2 * inner ℝ x z.1 + z.2

theorem score_linear (x : H) : IsLinearMap ℝ (score x) := by
  constructor
  · intro u v
    simp only [score, Prod.fst_add, Prod.snd_add, inner_add_right]
    ring
  · intro a u
    simp only [score, Prod.smul_fst, Prod.smul_snd, real_inner_smul_right, smul_eq_mul]
    ring

def zone : H ⊕ H → Set (H × ℝ)
  | .inl x => {z | ‖x‖^2 < score x z}
  | .inr y => {z | score y z < ‖y‖^2}

theorem convex_zone (i : H ⊕ H) : Convex ℝ (zone i) := by
  cases i with
  | inl x => exact convex_halfSpace_gt (score_linear x) _
  | inr y => exact convex_halfSpace_lt (score_linear y) _

theorem parameters : Splits P C ↔ (⋂ i ∈ P.disjSum C, zone i).Nonempty := by
  constructor
  · rintro ⟨c,r,a,b⟩
    refine ⟨(c,r-‖c‖^2),Set.mem_iInter₂.mpr ?_⟩
    rintro (x|x) hx
    · have u := a x (inl_mem_disjSum.mp hx)
      change ‖x‖^2 < 2 * inner ℝ x c + (r-‖c‖^2)
      rw [norm_sub_sq_real] at u
      linarith
    · have u := b x (inr_mem_disjSum.mp hx)
      change 2 * inner ℝ x c + (r-‖c‖^2) < ‖x‖^2
      rw [norm_sub_sq_real] at u
      linarith
  · rintro ⟨z,h⟩
    refine ⟨z.1,z.2+‖z.1‖^2,fun x hx => ?_,fun x hx => ?_⟩
    · have u : ‖x‖^2 < 2 * inner ℝ x z.1 + z.2 :=
        Set.mem_iInter₂.mp h (.inl x) (inl_mem_disjSum.mpr hx)
      rw [norm_sub_sq_real]
      linarith
    · have u : 2 * inner ℝ x z.1 + z.2 < ‖x‖^2 :=
        Set.mem_iInter₂.mp h (.inr x) (inr_mem_disjSum.mpr hx)
      rw [norm_sub_sq_real]
      linarith

variable [FiniteDimensional ℝ H]

-- 同时压缩两边，而非先后对两边各用一次 Carathéodory。
theorem small_failure (h : ¬ Splits P C) :
    ∃ A ⊆ P, ∃ B ⊆ C, A.card + B.card ≤ Module.finrank ℝ H + 2 ∧ ¬ Splits A B := by
  by_contra! g
  apply h
  rw [parameters]
  apply Convex.helly_theorem' (𝕜 := ℝ) (fun i _ => convex_zone i)
  intro I hi t
  have e := subset_disjSum.mp hi
  have n : I.toLeft.card + I.toRight.card ≤ Module.finrank ℝ H + 2 := by
    rw [card_toLeft_add_card_toRight]
    simpa [Module.finrank_prod] using t
  have s := parameters.mp (g _ e.1 _ e.2 n)
  rwa [toLeft_disjSum_toRight] at s

end
end EpsNets3D.Transversals.Variance
