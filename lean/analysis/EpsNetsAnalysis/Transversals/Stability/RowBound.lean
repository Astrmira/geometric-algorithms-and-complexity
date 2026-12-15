module

public import EpsNetsAnalysis.Transversals.Stability.Estimate

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {I : Type} {d : ℕ} {v : I → Space d} {S : Finset I}


theorem row_bound (v : I → Space d) (h : ∀ i, ‖v i‖ ≤ 2) (i : Option I) (f : Coeff d) :
    |lifted v i f| ≤ 9*‖f‖ := by
  have p : ‖f.1‖ ≤ ‖f‖ := le_max_left _ _
  have q : |f.2.2| ≤ ‖f‖ := by
    rw [←Real.norm_eq_abs]
    exact le_trans (show ‖f.2.2‖ ≤ ‖f.2‖ from le_max_right _ _) (le_max_right _ _)
  have r : |f.2.1| ≤ ‖f‖ := by
    rw [←Real.norm_eq_abs]
    exact le_trans (show ‖f.2.1‖ ≤ ‖f.2‖ from le_max_left _ _) (le_max_right _ _)
  cases i with
  | none => exact q.trans (by linarith [norm_nonneg f])
  | some i =>
    have a := (abs_real_inner_le_norm (v i) f.1).trans
      (mul_le_mul (h i) p (by positivity) (by norm_num))
    have b := mul_le_mul q (pow_le_pow_left₀ (norm_nonneg _) (h i) 2) (by positivity) (by positivity)
    change |2*inner ℝ (v i) f.1+f.2.1-f.2.2*‖v i‖^2| ≤ _
    apply (abs_sub _ _).trans
    apply (add_le_add (abs_add_le _ _) le_rfl).trans
    rw [abs_mul,abs_of_pos (by norm_num : (0:ℝ)<2),abs_mul,abs_of_nonneg (sq_nonneg ‖v i‖)]
    linarith only [a,b,r]

theorem shifted (v w : I → Space d) {δ : ℝ} (a : ∀ i, ‖v i‖ ≤ 1)
    (z : δ ≤ 1) (g : ∀ i, ‖w i-v i‖ ≤ δ) :
    ∀ i, ‖w i‖ ≤ 2 := by
  intro i
  have e := norm_add_le (w i-v i) (v i)
  rw [sub_add_cancel] at e
  linarith [a i,g i]

end
end EpsNets3D.Transversals.Stability
