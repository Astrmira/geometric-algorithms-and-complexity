module

public import EpsNetsAnalysis.Transversals.Staircase.LogMoment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    {a b x y : E} {A B D γ η : ℝ}

-- 斜率不依赖代表之间距离的下界，允许两代表相同。
theorem secant (hD : 0 ≤ D) (h : |B-A| ≤ 2*D*‖b-a‖) :
    ∃ (u : E) (t : ℝ), ‖u‖ ≤ 2*D ∧ ⟪u,a⟫+t=A ∧ ⟪u,b⟫+t=B := by
  by_cases he : b = a
  · rw [he,sub_self,norm_zero,mul_zero] at h
    have hb := sub_eq_zero.mp (abs_nonpos_iff.mp h)
    exact ⟨0,A,by simp; positivity,by simp,by simp [hb]⟩
  have hp := norm_pos_iff.mpr (sub_ne_zero.mpr he)
  let u := ((B-A)/‖b-a‖^2) • (b-a)
  have hh : ⟪u,b-a⟫ = B-A := by
    unfold u
    rw [real_inner_smul_left,real_inner_self_eq_norm_sq]
    field_simp
  rw [inner_sub_right] at hh
  refine ⟨u,A-⟪u,a⟫,?_,by ring,by linarith⟩
  unfold u
  rw [norm_smul,Real.norm_eq_abs,abs_div,abs_of_pos (by positivity : 0 < ‖b-a‖^2)]
  field_simp
  linarith

theorem secant_error {u : E} {t : ℝ} {g : E → ℝ}
    (hD : 0 < D) (hu : ‖u‖ ≤ 2*D) (ha : ⟪u,a⟫+t=g a)
    (hx : |g x - g a| ≤ 2*D*‖x-a‖) (hr : ‖x-a‖ ≤ γ/(16*D)) :
    |g x - (⟪u,x⟫+t)| ≤ γ/4 := by
  have hi := (abs_real_inner_le_norm u (x-a)).trans
    (mul_le_mul_of_nonneg_right hu (norm_nonneg _))
  rw [inner_sub_right] at hi
  have hr' := (le_div_iff₀ (by positivity : 0 < 16*D)).mp hr
  obtain ⟨hm,hp⟩ := abs_le.mp hi
  obtain ⟨hc,hd⟩ := abs_le.mp hx
  rw [abs_le]
  constructor <;> linarith

theorem box_pair (g : E → ℝ) (a b : E) (hD : 0 < D) (h : |g b - g a| ≤ 2*D*‖b-a‖) :
    ∃ (u : E) (t : ℝ), ‖u‖ ≤ 2*D ∧ ∀ x, ∀ z : E, (z = a ∨ z = b) →
      |g x-g z| ≤ 2*D*‖x-z‖ → ‖x-z‖ ≤ γ/(16*D) → |g x-(⟪u,x⟫+t)| ≤ γ/4 := by
  obtain ⟨u,t,hu,ha,hb⟩ := secant hD.le h
  refine ⟨u,t,hu,?_⟩
  intro x z hz
  exact secant_error hD hu (by rcases hz with rfl|rfl <;> assumption)

omit [InnerProductSpace ℝ E] in
theorem square_lip (hx : ‖x‖ ≤ D) (hy : ‖y‖ ≤ D) :
    |‖x‖^2 - ‖y‖^2| ≤ 2*D*‖x-y‖ := by
  rw [sq_sub_sq, abs_mul,abs_of_nonneg (by positivity : 0 ≤ ‖x‖+‖y‖)]
  exact mul_le_mul (by linarith) (abs_norm_sub_norm_le x y) (abs_nonneg _) (by linarith [norm_nonneg x])

omit [InnerProductSpace ℝ E] in
theorem sphere_lip (hD : D ≤ 1/4) (hx : ‖x‖ ≤ D) (hy : ‖y‖ ≤ D) :
    |√(1-‖x‖^2) - √(1-‖y‖^2)| ≤ 2*D*‖x-y‖ := by
  have h (z : E) (hz : ‖z‖ ≤ D) : 0 ≤ 1-‖z‖^2 ∧ 1/2 ≤ √(1-‖z‖^2) := by
    have hp : (1/2:ℝ)^2 ≤ 1-‖z‖^2 := by nlinarith [norm_nonneg z]
    exact ⟨by linarith,Real.le_sqrt_of_sq_le hp⟩
  obtain ⟨ha,ha'⟩ := h x hx
  obtain ⟨hb,hb'⟩ := h y hy
  have hl : 1 ≤ |√(1-‖x‖^2) + √(1-‖y‖^2)| := by
    exact (show 1 ≤ √(1-‖x‖^2) + √(1-‖y‖^2) by linarith).trans (le_abs_self _)
  apply le_trans (le_mul_of_one_le_left (abs_nonneg _) hl)
  rw [← abs_mul,← sq_sub_sq,Real.sq_sqrt ha,Real.sq_sqrt hb,
    show (1-‖x‖^2)-(1-‖y‖^2) = -(‖x‖^2-‖y‖^2) by ring,abs_neg]
  exact square_lip hx hy

theorem mesh_error {v e : E} (hy : ‖y‖ ≤ D) (hD : 0 < D)
    (he : ‖v-e‖ ≤ γ/(4*D)) : |⟪v,y⟫ - ⟪e,y⟫| ≤ γ/4 := by
  rw [← inner_sub_left]
  have h := mul_le_mul he hy (norm_nonneg _) ((norm_nonneg _).trans he)
  exact (abs_real_inner_le_norm _ _).trans (h.trans (by field_simp; exact le_rfl))

end
end EpsNets3D.Transversals.Staircase
