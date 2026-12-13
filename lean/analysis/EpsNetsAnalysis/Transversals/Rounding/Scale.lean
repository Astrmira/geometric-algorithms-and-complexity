module

public import EpsNetsAnalysis.Transversals.Rounding.Error

@[expose] public section

namespace EpsNets3D.Transversals.Round
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d m : ℕ} {B N x y : ℝ} {u v : Space d}

def budget (d : ℕ) (B : ℝ) := 100*(d+1:ℝ)*B^4

theorem size_lower (h : 1 ≤ B) (d : ℕ) : 1 ≤ budget d B := by
  have l : 1 ≤ B^4 := one_le_pow₀ h
  unfold budget
  exact one_le_mul_of_one_le_of_one_le (by linarith [Nat.cast_nonneg (α:=ℝ) d]) l

theorem small (h : 1 ≤ B) (d : ℕ) :
    3*(d:ℝ)*((budget d B)⁻¹*(2*B+1)) < (B⁻¹)^3 := by
  have a : 0 < B := by linarith
  unfold budget
  field_simp
  nlinarith [Nat.cast_nonneg (α:=ℝ) d]

theorem rescale (u v : Space d) (h : 0 < N) :
    margin (snap N u) (snap N v) = (N⁻¹)^2 * margin (rounded N u) (rounded N v) := by
  rw [margin,margin,snap,snap,real_inner_smul_left,real_inner_smul_right,
    norm_smul,Real.norm_eq_abs,abs_of_pos (inv_pos.mpr h)]
  ring

theorem signs (h : 1 ≤ B) (b : ‖u‖ ≤ B) (c : ‖v‖ ≤ B) :
    ((B⁻¹)^3 ≤ margin u v → 0 < margin (rounded (budget d B) u) (rounded (budget d B) v)) ∧
    (margin u v ≤ -(B⁻¹)^3 → margin (rounded (budget d B) u) (rounded (budget d B) v) < 0) := by
  have a := size_lower h d
  have t : 0 < budget d B := by linarith
  obtain ⟨l,r⟩ := abs_lt.mp ((margin_error b c a).trans_lt (small h d))
  rw [rescale u v t] at l r
  have g : 0 < ((budget d B)⁻¹)^2 := by positivity
  constructor <;> intro e
  · apply pos_of_mul_pos_right _ g.le
    linarith
  exact neg_of_mul_neg_right (by linarith) g.le

theorem bound (h : 1 ≤ B) (b : ‖u‖ ≤ B) (i : Fin d) :
    |(integer (budget d B) u i:ℝ)| ≤ (100*(d+1:ℝ)+1)*B^5 := by
  apply (integer_size b (zero_le_one.trans (size_lower h d)) i).trans
  unfold budget
  linarith [one_le_pow₀ (n:=5) h]

end
end EpsNets3D.Transversals.Round
