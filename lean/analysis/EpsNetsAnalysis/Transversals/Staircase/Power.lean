module

public import EpsNetsAnalysis.Transversals.Staircase.Secant

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    {a b x y : E} {A B D γ η : ℝ}

-- 近似的唯一对象是高度，球心没有范数上界。
theorem preserve_power (x c u : E) (t r : ℝ) (hη : 0 < η)
    (hh : |‖x‖^2 - (⟪u,x⟫ + t)| ≤ η/4) (hm : η ≤ |r - ‖x-c‖^2|) :
    (‖x-c‖^2 < r ↔ 0 < ⟪(2:ℝ) • c - u,x⟫ + (r - ‖c‖^2 - t)) := by
  rw [norm_sub_sq_real] at hm
  rw [norm_sub_sq_real,inner_sub_left,real_inner_smul_left,real_inner_comm x c]
  obtain ⟨hl,hu⟩ := abs_le.mp hh
  rcases le_abs.mp hm with h|h <;> constructor <;> intro <;> linarith

theorem power_pair (a b : E) (hD : 0 < D) (hη : 0 < η)
    (ha : ‖a‖ ≤ D) (hb : ‖b‖ ≤ D) :
    ∃ (u : E) (t : ℝ), ‖u‖ ≤ 2*D ∧
      ∀ x : E, ‖x‖ ≤ D → (‖x-a‖ ≤ η/(16*D) ∨ ‖x-b‖ ≤ η/(16*D)) →
        ∀ (c : E) (r : ℝ), η ≤ |r - ‖x-c‖^2| →
        (‖x-c‖^2 < r ↔ 0 < ⟪(2:ℝ) • c - u,x⟫ + (r - ‖c‖^2 - t)) := by
  obtain ⟨u,t,hu,hh⟩ := box_pair (γ:=η) (fun x => ‖x‖^2) a b hD (square_lip hb ha)
  refine ⟨u,t,hu,?_⟩
  intro x hx hd c r hm
  apply preserve_power x c u t r hη _ hm
  rcases hd with hy|hy
  · exact hh x a (Or.inl rfl) (square_lip hx ha) hy
  exact hh x b (Or.inr rfl) (square_lip hx hb) hy

theorem dilate (x c : E) (s r : ℝ) :
    (s*r)^2 - ‖s • x - s • c‖^2 = s^2 * (r^2 - ‖x-c‖^2) := by
  rw [← smul_sub, norm_smul,Real.norm_eq_abs,mul_pow,mul_pow,sq_abs,mul_sub]

theorem center_power (s L η : ℝ) (hx : ‖x‖ = 1) (hy : ‖y‖ = 1) :
    (L-s)^2+η - ‖s • x - L • y‖^2 = η - 2*L*s*(1-⟪x,y⟫) := by
  rw [norm_sub_sq_real,norm_smul,norm_smul,Real.norm_eq_abs,Real.norm_eq_abs,
    hx,hy,mul_one,mul_one,sq_abs,sq_abs,real_inner_smul_left,real_inner_smul_right]
  ring

theorem power_gap {lo hi z : ℝ} (h : 2*η ≤ hi-lo) (hz : z ≤ lo ∨ hi ≤ z) :
    η ≤ |(lo+hi)/2-z| := by
  rw [le_abs]
  rcases hz with h1|h2
  · left; linarith
  right; linarith

end
end EpsNets3D.Transversals.Staircase
