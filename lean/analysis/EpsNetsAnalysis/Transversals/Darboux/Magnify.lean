module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {D s a b d r γ : ℝ}

def score (D s a b d : ℝ) :=
  2*D*a/(1+D^2*s) + b*((1-D^2*s)/(1+D^2*s)) + d

def enlarged (D s a b d : ℝ) :=
  (2*a/(1+s) + (b+d)/(2*D)*(1+(1-s)/(1+s)) +
   D*(d-b)/2*(1-(1-s)/(1+s)))/2

theorem factor (hD : 0 < D) (hs : 0 ≤ s) :
    enlarged D s a b d = (1+D^2*s)/(2*D*(1+s))*score D s a b d := by
  unfold score enlarged
  field_simp
  ring

theorem magnify (hD : 0 < D) (hs : 0 ≤ s) (hu : s ≤ 1)
    (hg : 0 ≤ γ) (he : γ ≤ |score D s a b d|) :
    γ/(4*D) ≤ |enlarged D s a b d| ∧
    (enlarged D s a b d < 0 ↔ score D s a b d < 0) := by
  have hp : 0 < (1+D^2*s)/(2*D*(1+s)) := by positivity
  rw [factor hD hs,abs_mul,abs_of_pos hp]
  refine ⟨?_,?_⟩
  · have hq : 1/(4*D) ≤ (1+D^2*s)/(2*D*(1+s)) := by
      field_simp
      nlinarith [mul_nonneg (sq_nonneg D) hs]
    exact le_trans (by ring_nf; exact le_rfl) (mul_le_mul hq he hg hp.le)
  constructor
  · exact fun h => lt_of_not_ge fun q => not_lt_of_ge (mul_nonneg hp.le q) h
  exact mul_neg_of_pos_of_neg hp

theorem short_normal (hD : 0 < D) (hu : D ≤ 1/4) (hc : |b+d| ≤ D)
    (hb : |b| ≤ 1) (hd : |d| ≤ 1) (hr : r^2+b^2 ≤ 1) :
    (r/2)^2 + (((b+d)/(2*D) - D*(d-b)/2)/2)^2 ≤ 1 := by
  have hi : |(b+d)/(2*D)| ≤ 1/2 := by
    rw [abs_div,abs_of_pos (show 0 < 2*D by positivity)]
    apply (div_le_iff₀ (by positivity)).mpr
    linarith
  have hj : |D*(d-b)/2| ≤ 1/4 := by
    rw [abs_div,abs_mul,abs_of_pos hD,abs_of_pos (by norm_num : (0:ℝ) < 2)]
    linarith only [mul_le_mul hu ((abs_sub _ _).trans (add_le_add hd hb)) (abs_nonneg _)
      (by norm_num)]
  have hq := (abs_sub _ _).trans (add_le_add hi hj)
  have hv := pow_le_pow_left₀ (abs_nonneg _) hq 2
  rw [sq_abs] at hv
  linarith [sq_nonneg b]

theorem size_after_zoom (hD : 0 < D) (hu : D ≤ 1/4)
    (he : D^2*(1+D^2*s) = 4*D^2*s) : 1/4 ≤ s ∧ s ≤ 1 ∧ 4/5 ≤ 4*s/(1+s) := by
  have hq : (4-D^2)*s = 1 := by
    apply mul_left_cancel₀ (show D^2 ≠ 0 by positivity)
    linarith
  have hl : 0 < 4-D^2 := by nlinarith
  have hs : 0 < s := pos_of_mul_pos_right (by rw [hq]; norm_num : 0 < (4-D^2)*s) hl.le
  have hk : 1/4 ≤ s := by nlinarith [mul_nonneg (sq_nonneg D) hs.le]
  refine ⟨hk,?_,?_⟩
  · nlinarith [mul_le_mul_of_nonneg_right (show D^2 ≤ 1 by nlinarith) hs.le]
  · apply (le_div_iff₀ (by positivity)).mpr
    linarith

end
end EpsNets3D.Transversals.Darboux
