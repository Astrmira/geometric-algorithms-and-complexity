module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Parallel
noncomputable section
open scoped Classical
open Finset

def advantage (d u : ℝ) := d*(2*u-d)

variable {d u v y x z t : ℝ}

theorem attenuation (hd : 0 < d) (hb : t ≤ 1)
    (h : t*advantage d u ≤ advantage d v) : t*u ≤ v := by
  unfold advantage at h
  have e : t*(2*u-d) ≤ 2*v-d := le_of_mul_le_mul_left (by linarith) hd
  nlinarith

theorem loses (hd : 0 < d) (h : advantage d v < advantage d u) : v < u := by
  unfold advantage at h
  linarith [lt_of_mul_lt_mul_left h hd.le]

theorem drop (hd : 0 < d) (hu : d ≤ u)
    (h : advantage d v ≤ 24/25*advantage d u) : v ≤ 49/50*u := by
  unfold advantage at h
  have e : 2*v-d ≤ 24/25*(2*u-d) := le_of_mul_le_mul_left (by linarith) hd
  linarith

theorem ratio (d y u v : ℝ) : d*(advantage y u-advantage y v) =
    y*(advantage d u-advantage d v) := by
  unfold advantage
  ring

theorem three_rows (hx : 0 < x) (hy : 0 < y) (hz : 0 < z) (ht : z < 2*u)
    (x₀ : advantage x u ≤ 16^2) (x₂ : 16^2/8 ≤ advantage x t)
    (y₀ : 32^2/8 ≤ advantage y u) (y' : advantage y u ≤ 32^2)
    (y₁ : 32^2/8 ≤ advantage y v) (y₂ : advantage y t ≤ 1/4)
    (z₀ : 512^2/8 ≤ advantage z u) (z₁ : advantage z v ≤ 1/4) : False := by
  have low : 1/8*u ≤ t := attenuation hx (by norm_num) (by linarith)
  have yp : u/5 < y := by
    unfold advantage at y₀ y₂
    by_contra! e
    nlinarith [mul_le_mul_of_nonneg_right low hy.le,mul_le_mul_of_nonneg_right e hy.le]
  have h : z < 10*y := by linarith
  have large : 32000 < advantage z u-advantage z v := by linarith
  have small : advantage y u-advantage y v ≤ 1024 := by linarith
  linarith [mul_lt_mul_of_pos_left large hy,mul_le_mul_of_nonneg_left small hz.le,
    ratio y z u v]

end
end EpsNets3D.Transversals.Parallel
