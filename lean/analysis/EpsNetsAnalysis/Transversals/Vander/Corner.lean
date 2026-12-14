module

public import EpsNetsAnalysis.Transversals.Vander.Lead

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

theorem dilute (h : Active b P i) (r : 0 ≤ x) (s : 0 ≤ y)
    (q : 0 ≤ d) (w : d ≤ 1) (u : y ≤ d*x) : term P i y ≤ d*term P i x := by
  have v := pow_le_pow_of_le_one q w (show 1 ≤ i from h.1)
  rw [pow_one] at v
  rw [term,term,mul_left_comm d]
  apply mul_le_mul_of_nonneg_left _ (abs_nonneg _)
  apply (pow_le_pow_left₀ s u i).trans
  rw [mul_pow]
  exact mul_le_mul_of_nonneg_right v (pow_nonneg r _)

def fraction (b : ℕ) := 1/(4*bound b^2)

theorem frac_pos (b : ℕ) : 0 < fraction b := by
  have := pos b
  unfold fraction
  positivity

theorem frac_le (b : ℕ) : fraction b ≤ 1 := by
  have t := pos b
  rw [fraction,div_le_iff₀ (by positivity)]
  nlinarith [lower b]

theorem Growth.corner (h : Growth b P a) (e : 0 ≤ a) (s : 0 ≤ x)
    (r : x ≤ fraction b*a) : P.eval x ≤ P.eval a/4 := by
  have p := frac_pos b
  have l := pos b
  have z := h.nonneg e le_rfl
  have t : ∀ i,Active b P i → term P i x ≤ fraction b*(bound b*P.eval a) :=
    fun i d => (dilute d e s p.le (frac_le b) r).trans
      (mul_le_mul_of_nonneg_left (h.control e le_rfl d.2.1) p.le)
  exact (h.total s (by positivity) t).trans_eq (by unfold fraction;field_simp)

end
end EpsNets3D.Transversals.Vander
