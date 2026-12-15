module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Tangent
noncomputable section
open scoped Classical
open Finset

variable {a b c u v x y h r L G S : ℝ}

def chord (a h : ℝ) := a^2*h*(2-h)

theorem exact_chord (ha : 0 < a) (hb : 0 < b) :
    (x/a)^2+((y-b)/b)^2 < 1 ↔ x^2 < chord a (y/b) := by
  unfold chord
  field_simp
  constructor <;> intro e <;> linarith

theorem bounds (ha : 1 ≤ a) (hu : a ≤ 2) (hh : 0 ≤ h) (hc : h ≤ 1) :
    h ≤ chord a h ∧ chord a h ≤ 8*h := by
  have hi : h ≤ a^2*h := by
    simpa using mul_le_mul_of_nonneg_right (pow_le_pow_left₀ (by norm_num) ha 2) hh
  have hj : a^2*h ≤ 4*h := by
    exact (mul_le_mul_of_nonneg_right
      (pow_le_pow_left₀ (by linarith : 0 ≤ a) hu 2) hh).trans (by norm_num)
  unfold chord
  exact ⟨hi.trans (le_mul_of_one_le_right (by positivity) (by linarith)),
    (mul_le_mul_of_nonneg_left (by linarith : 2-h ≤ 2) (by positivity : 0 ≤ a^2*h)).trans
      (by linarith)⟩

theorem inside (ha : 1 ≤ a) (hu : a ≤ 2) (hr : 0 < r)
    (hx : |x| ≤ 2*r) (hl : 64*r^2 ≤ h) (hc : h ≤ 1) :
    x^2 < chord a h := by
  have he := pow_le_pow_left₀ (abs_nonneg _) hx 2
  rw [sq_abs] at he
  linarith only [he,hl,(bounds ha hu (by linarith [sq_nonneg r]) hc).1,sq_pos_of_pos hr]

theorem outside (ha : 1 ≤ a) (hu : a ≤ 2) (hl : 0 ≤ h) (hc : h ≤ 1)
    (hs : 0 < L) (hg : 64*h ≤ L^2) (hx : L/2 ≤ |x|) :
    chord a h < x^2 := by
  have he := pow_le_pow_left₀ (by positivity) hx 2
  rw [sq_abs] at he
  linarith only [he,hg,(bounds ha hu hl hc).2,sq_pos_of_pos hs]

theorem above (ha : 1 ≤ a) (hu : a ≤ 2) (hl : 0 ≤ h) (hc : h ≤ 1)
    (hr : 0 < r) (hg : 16*h ≤ r^2) (hx : r ≤ |x|) : chord a h < x^2 := by
  have he := pow_le_pow_left₀ hr.le hx 2
  rw [sq_abs] at he
  linarith only [he,hg,(bounds ha hu hl hc).2,sq_pos_of_pos hr]

theorem below (ha : 1 ≤ a) (hc : 2 < h) : chord a h < x^2 :=
  (mul_neg_of_pos_of_neg (by have := lt_of_lt_of_le zero_lt_one ha
                             have : 0 < h := by linarith
                             positivity : 0 < a^2*h)
    (by linarith : 2-h < 0)).trans_le (sq_nonneg _)

-- 纵轴间距至少四个二进制单位时，水平轴逐行任意选取仍保持尾部严格下降。
theorem tail (ha : 1 ≤ a) (hu : a ≤ 2) (hc : 1 ≤ c) (hv : c ≤ 2)
    (hy : 0 < y) (hu' : y ≤ u) (hg : 16*u ≤ v) :
    chord c (y/v) < chord a (y/u) := by
  have hp : 0 < u := hy.trans_le hu'
  have hq : 0 < v := by linarith
  have hm : 8*(y/v) < y/u := by
    field_simp
    linarith
  exact ((bounds hc hv (by positivity) ((div_le_one hq).mpr (by linarith))).2.trans_lt hm).trans_le
    (bounds ha hu (by positivity) ((div_le_one hp).mpr hu')).1

theorem rise {w : ℝ} (h : 0 < b) (hc : 0 < c) (hm : 0 < a)
    (hd : w = a*(c/b)^2) (he : c ≤ b/8) (hz : 0 ≤ x) (hx : x ≤ w/2) :
    c^2 ≤ chord b ((w+x)/a) ∧ chord b ((w+x)/a) ≤ 3*c^2 := by
  have hq : 0 ≤ w := by rw [hd]; positivity
  have hw : w ≤ a/64 := by
    have hj : c/b ≤ 1/8 := (div_le_iff₀ h).mpr (by linarith)
    rw [hd]
    exact (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (by positivity) hj 2) hm.le).trans
      (by linarith)
  have h₁ : b^2*((w+x)/a) ≤ 3*c^2/2 := by
    field_simp
    have ht : b^2*w = a*c^2 := by rw [hd]; field_simp
    linarith [mul_le_mul_of_nonneg_left hx (sq_nonneg b)]
  have h₂ : c^2 ≤ b^2*((w+x)/a) := by
    field_simp
    rw [hd]
    field_simp
    nlinarith [mul_nonneg (sq_nonneg b) hz]
  have hh : 0 ≤ (w+x)/a := by positivity
  have hi : (w+x)/a ≤ 1 := (div_le_one hm).mpr (by linarith)
  unfold chord
  constructor
  · exact h₂.trans (le_mul_of_one_le_right (by positivity) (by linarith))
  exact (mul_le_mul_of_nonneg_left (by linarith : 2-(w+x)/a ≤ 2)
    (by positivity : 0 ≤ b^2*((w+x)/a))).trans (by linarith)

end
end EpsNets3D.Transversals.Tangent
