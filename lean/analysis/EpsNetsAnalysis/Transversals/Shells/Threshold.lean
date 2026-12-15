module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Shells
noncomputable section
open scoped Classical
open Finset

def level (Q r : ℝ) := (r + Q/r)/2

theorem score {r Q v : ℝ} (hr : 0 < r) :
    r^2 + Q - 2*r*v < 0 ↔ level Q r < v := by
  unfold level
  field_simp
  constructor <;> intro h <;> linarith

theorem step {x y Q : ℝ} (hx : 0 < x) (hy : 0 < y) :
    level Q y - level Q x = (y-x)*(x*y-Q)/(2*x*y) := by
  unfold level
  field_simp
  ring

theorem right_side {x y Q Δ R : ℝ} (hx : 0 < x) (hR : y ≤ R) (hd : 0 < Δ)
    (hg : Δ ≤ y-x) (hQ : Q ≤ x*(y-2*Δ)) :
    Δ^2 / R ≤ level Q y - level Q x := by
  have hy : 0 < y := by linarith
  rw [step hx hy]
  refine (div_le_div_of_nonneg_left (sq_nonneg Δ) hy hR).trans ?_
  apply (div_le_div_iff₀ hy (by positivity : 0 < 2*x*y)).mpr
  have m : 2*Δ*x ≤ x*y-Q := by linarith
  have t := mul_le_mul hg m (by positivity) (by linarith)
  nlinarith [mul_le_mul_of_nonneg_right t hy.le]

theorem left_side {x y Q Δ R : ℝ} (hx : 0 < x) (hR : x ≤ R) (hd : 0 < Δ)
    (hg : Δ ≤ y-x) (hQ : y*(x+2*Δ) ≤ Q) :
    Δ^2 / R ≤ level Q x - level Q y := by
  have hy : 0 < y := by linarith
  rw [step hy hx]
  refine (div_le_div_of_nonneg_left (sq_nonneg Δ) hx hR).trans ?_
  apply (div_le_div_iff₀ hx (by positivity : 0 < 2*y*x)).mpr
  have m : 2*Δ*y ≤ Q-x*y := by linarith
  have t := mul_le_mul hg m (by positivity) (by linarith)
  nlinarith [mul_le_mul_of_nonneg_right t hx.le]

theorem replacement {r s Q v w E : ℝ} (hr : 0 < r) (hs : 0 < s)
    (loss : v-w ≤ E) (gain : E ≤ level Q r - level Q s)
    (hit : r^2 + Q - 2*r*v < 0) : s^2 + Q - 2*s*w < 0 := by
  rw [score hr] at hit
  rw [score hs]
  linarith

end
end EpsNets3D.Transversals.Shells
