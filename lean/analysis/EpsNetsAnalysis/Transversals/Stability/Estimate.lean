module

public import EpsNetsAnalysis.Transversals.Stability.Balls

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {I : Type} {d : ℕ} {v : I → Space d} {S : Finset I}


theorem vary (v w : Space d) (a : ‖v‖ ≤ 1) (b : ‖w‖ ≤ 2) (f : Coeff d) :
    |(2*inner ℝ w f.1 + f.2.1 - f.2.2*‖w‖^2) -
      (2*inner ℝ v f.1 + f.2.1 - f.2.2*‖v‖^2)| ≤ 5 * ‖w-v‖ * ‖f‖ := by
  have p : ‖f.1‖ ≤ ‖f‖ := le_max_left _ _
  have q : |f.2.2| ≤ ‖f‖ := by
    rw [←Real.norm_eq_abs]
    exact le_trans (show ‖f.2.2‖ ≤ ‖f.2‖ from le_max_right _ _) (le_max_right _ _)
  have h : |‖w‖^2-‖v‖^2| ≤ 3*‖w-v‖ := by
    rw [sq_sub_sq,abs_mul,abs_of_nonneg (show 0 ≤ ‖w‖+‖v‖ by positivity)]
    exact mul_le_mul (by linarith) (abs_norm_sub_norm_le w v) (by positivity) (by norm_num)
  have u := (abs_real_inner_le_norm (w-v) f.1).trans (mul_le_mul_of_nonneg_left p (by positivity))
  have r : |f.2.2*(‖w‖^2-‖v‖^2)| ≤ ‖f‖*(3*‖w-v‖) := by
    rw [abs_mul]
    exact mul_le_mul q h (by positivity) (by positivity)
  rw [show 2*inner ℝ w f.1 + f.2.1 - f.2.2*‖w‖^2 -
      (2*inner ℝ v f.1 + f.2.1 - f.2.2*‖v‖^2) =
      2*inner ℝ (w-v) f.1 - f.2.2*(‖w‖^2-‖v‖^2) by rw [inner_sub_left];ring]
  apply (abs_sub _ _).trans
  rw [abs_mul,abs_of_pos (by norm_num : (0:ℝ)<2)]
  linarith only [u,r]

theorem move_gap (v w : I → Space d) {δ : ℝ} (a : ∀ i, ‖v i‖ ≤ 1)
    (z : δ ≤ 1) (g : ∀ i, ‖w i-v i‖ ≤ δ/10) (p : 0 < δ)
    (i : Option I) (f : Coeff d) :
    |lifted w i f - lifted v i f| ≤ δ/2 * ‖f‖ := by
  cases i with
  | none =>
    change |f.2.2-f.2.2| ≤ _
    rw [sub_self,abs_zero]
    positivity
  | some i =>
    have b : ‖w i‖ ≤ 2 := by
      have e := norm_add_le (w i-v i) (v i)
      rw [sub_add_cancel] at e
      linarith [a i,g i]
    exact (vary _ _ (a i) b f).trans (mul_le_mul_of_nonneg_right (by linarith [g i]) (by positivity))

end
end EpsNets3D.Transversals.Stability
