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

variable {z c a r d u v b K w t : ℝ}

def dist (u z c : ℝ) := u+(z-c)^2

theorem singleton (ha : 0 < a) (lo : dist u z c < dist u (z-a) c)
    (hi : dist u z c < dist u (z+a) c) :
    |c-z| < a/2 := by
  unfold dist at *
  rw [abs_lt]
  constructor <;> apply lt_of_mul_lt_mul_left _ ha.le <;> nlinarith

theorem calibrate (h₀ : |u-z| < (1/2+r)*a) (h₂ : |v-(z+2*a)| < (1/2+r)*a) :
    (1-2*r)*a < v-u ∧ v-u < (3+2*r)*a := by
  rw [abs_lt] at h₀ h₂
  constructor <;> linarith

theorem projected (ha : 0 ≤ a) (hd : 0 ≤ d) (lower : d ≤ |z-c|)
    (upper : |z-c| ≤ a+d) {hit : Prop}
    (yes : hit → dist u (z-a) c < K ∧ dist u (z+a) c < K)
    (no : ¬ hit → K ≤ dist u z c) :
    u < K-(a+d)^2 ↔ hit := by
  constructor
  · intro h
    by_contra e
    have q := pow_le_pow_left₀ (abs_nonneg _) upper 2
    rw [sq_abs] at q
    have g := no e
    unfold dist at g
    linarith
  intro h
  obtain ⟨hs,ht⟩ := yes h
  unfold dist at hs ht
  rcases le_total c z with e|e
  · rw [abs_of_nonneg (sub_nonneg.mpr e)] at lower
    linarith [pow_le_pow_left₀ (by positivity : 0 ≤ a+d)
      (add_le_add_right lower a) 2]
  rw [abs_of_nonpos (sub_nonpos.mpr e)] at lower
  linarith [pow_le_pow_left₀ (by positivity : 0 ≤ a+d)
    (add_le_add_right lower a) 2]

theorem bracketed {hit : Prop} (lo : a ≤ z) (hi : z ≤ b)
    (yes : hit → dist u a c < K ∧ dist u b c < K)
    (no : ¬ hit → K ≤ dist u z c) :
    u < K-max ((a-c)^2) ((b-c)^2) ↔ hit := by
  constructor
  · intro h
    by_contra e
    have t := no e
    unfold dist at t
    rcases le_total z c with f|f
    · nlinarith [le_max_left ((a-c)^2) ((b-c)^2)]
    nlinarith [le_max_right ((a-c)^2) ((b-c)^2)]
  intro h
  obtain ⟨s,t⟩ := yes h
  unfold dist at s t
  rw [lt_sub_comm]
  exact max_lt (by linarith) (by linarith)

theorem single_width (lo : z-a < u) (hi : u < z+a)
    (tl : t-b < u) (th : u < t+b) : |z-t| < a+b := by
  rw [abs_lt]
  constructor <;> linarith

end
end EpsNets3D.Transversals.Parallel
