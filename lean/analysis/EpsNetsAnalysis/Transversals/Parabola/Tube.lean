module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Parabola
noncomputable section
open scoped Classical
open Finset

def minor (x y z : Fin 3 → ℝ) :=
  x 0*y 1*z 2+x 1*y 2*z 0+x 2*y 0*z 1 -
  (x 0*y 2*z 1+x 1*y 0*z 2+x 2*y 1*z 0)

theorem bounded {x y z : Fin 3 → ℝ} {L D : ℝ} (hl : 0 < L) (hd : 0 < D)
    (hx : ∀ i, |x i| ≤ L) (hy : ∀ i, |y i| ≤ D) (hz : ∀ i, |z i| ≤ D) :
    |minor x y z| ≤ 6*L*D^2 := by
  have bound (i j k : Fin 3) : |x i*y j*z k| ≤ L*D*D := by
    rw [abs_mul, abs_mul]
    exact mul_le_mul (mul_le_mul (hx i) (hy j) (by positivity) hl.le) (hz k)
      (by positivity) (by positivity)
  have h (i j k : Fin 3) := abs_le.mp (bound i j k)
  unfold minor
  apply abs_le.mpr
  constructor <;> linarith [h 0 1 2,h 1 2 0,h 2 0 1,h 0 2 1,h 1 0 2,h 2 1 0]

theorem tube {x y z : Fin 3 → ℝ} {L Q : ℝ} (hl : 0 < L) (hq : 0 < Q)
    (hx : ∀ i, |x i| ≤ L) (hy : ∀ i, |y i| ≤ 4*L^2/Q)
    (hz : ∀ i, |z i| ≤ 4*L^2/Q) (sep : 1 ≤ |minor x y z|) :
    Q^2 ≤ 96*L^5 := by
  have h := sep.trans (bounded hl (by positivity) hx hy hz)
  field_simp at h
  linarith

theorem fifth_power {L Q M : ℝ} (hl : 0 < L) (hq : 0 < Q) (hm : 0 < M)
    (narrow : Q^2 ≤ 96*L^5) (long : M*L ≤ 8*Q) :
    M^5 ≤ 96 * 8^5 * Q^3 := by
  apply le_of_mul_le_mul_right _ (pow_pos hl 5)
  calc
    _ = (M*L)^5 := (mul_pow ..).symm
    _ ≤ (8*Q)^5 := pow_le_pow_left₀ (by positivity) long _
    _ = 8^5*Q^3*Q^2 := by ring
    _ ≤ 8^5*Q^3*(96*L^5) := mul_le_mul_of_nonneg_left narrow (by positivity)
    _ = _ := by ring

end
end EpsNets3D.Transversals.Parabola
