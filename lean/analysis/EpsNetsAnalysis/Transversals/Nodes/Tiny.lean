module

public import EpsNetsAnalysis.Transversals.Nodes.Scale
public import EpsNetsAnalysis.Transversals.Rank.Nodes

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem large_scale (v : 0 < m) (g : 8*m ≤ l) (e : 0 < a)
    (q : 2 ≤ a*m) (b : ℕ) :
    scale (Icc m b) (sequence l a) l (weightR m l) < 1 := by
  calc
    _ ≤ ∑ j ∈ Icc m b,boundL m l*(1/(j:ℝ)^2) := by
      apply sum_le_sum
      intro j t
      have u := (mem_Icc.mp t).1
      exact (mul_le_mul_of_nonneg_right (coeff_bound v e q t l)
        (pow_nonneg (rad_pos v u).le l)).trans (term v u g)
    _ ≤ boundL m l*(2/(m:ℝ)) := by
      rw [←mul_sum]
      exact mul_le_mul_of_nonneg_left (recip v b) (by unfold boundL;positivity)
    _ < 1 := tail_bound v g

end
end EpsNets3D.Transversals.Rank
