module

public import EpsNetsAnalysis.Transversals.Embedding16.Slot

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


variable [Fintype V] {c g u v : V → ℝ} {i j : ℝ}

theorem offset_small (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H)
    (a : small H 1 c) (b : small H 5 u) (e : budget H 1 i) :
    budget H 45 (offset (H^20) c u i) := by
  have z := power_budget (by linarith : 0 ≤ H) 20
  exact (((z.pow 2).mul ((a.dot a n).add (e.pow 2) p)).neg).sub (z.mul (b.dot a n)) p

omit [Fintype V] in
theorem label_small (p : 2 ≤ H) (a : small H 1 c)
    (b : small H 5 u) (e : budget H 1 i) : small H 42 (label (H^20) c u i) := by
  have t : 1 ≤ H := by linarith
  have z := power_budget (by linarith : 0 ≤ H) 20
  refine (((a.scale ((two_budget p).mul z)).plus b p).mono t (by decide)).pair ?_
  intro l
  fin_cases l
  · exact ((two_budget p).mul (z.pow 2)).mul e
  exact (z.pow 2).neg.mono t (by decide)

theorem spill_small (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H)
    (a : small H 1 c) (b : small H 2 v) (e : budget H 1 i) :
    small H 6 (spill (H^20) c v i) := by
  have t : 1 ≤ H := by linarith
  refine (b.mono t (by decide)).pair ?_
  intro l
  fin_cases l
  · exact e.mono t (by decide)
  exact ((a.dot a n).add (e.pow 2) p).add
    (((two_budget p).mul (a.dot b n)).div (one_le_pow₀ t)) p

theorem wrong_dot (p : 2 ≤ H) (n : (Fintype.card V:ℝ) ≤ H)
    (a : small H 1 c) (d : small H 1 g) (b : small H 5 u) (e : small H 2 v)
    (h : 1 ≤ (i-j)^2) (z : budget H 9 (s+dot u v)) :
    s + (offset (H^20) c u i + dot (label (H^20) c u i) (query (H^20) g v j)) ≤ -1 := by
  have h0 : 0 < H := by linarith
  have r := power_budget h0.le 20
  have w := r.mul ((((two_budget p).mul ((a.minus d p).dot e n))).add
    (b.dot (d.minus a p) n) p)
  have l := dominate (m:=30) (n:=40) p (by decide) (z.add w p).neg
  have y : H^40 ≤ (H^20)^2*(dot (c-g) (c-g)+(i-j)^2) := by
    rw [←pow_mul]
    exact le_mul_of_one_le_right (by positivity)
      (le_add_of_nonneg_of_le (dot_self_nonneg _) h)
  rw [exact_dot (by positivity)]
  linarith only [l,y]

end
end EpsNets3D.Transversals.Embedding16
