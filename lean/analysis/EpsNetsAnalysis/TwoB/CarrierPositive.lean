module

public import EpsNetsAnalysis.TwoB.CarrierGradient

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

variable {x y : ℝ → ℝ} {w : Wt} {t l h : ℝ}

theorem no_line (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y)
    (b : bent x y t) (z : flatAt (form (basis x y) w) t) (a : w 0 = 0) (c : w 1 = 0) :
    w = 0 := by
  have e := z.first m n
  have f := z.second m n
  have d := z.start
  simp only [gx,gy,a,c,mul_zero,zero_mul,zero_add] at e f d
  unfold bent at b
  have u : w 2 = 0 := (mul_eq_zero.mp (show w 2 *
      (deriv x t * deriv (deriv y) t - deriv y t * deriv (deriv x) t) = 0 by
      linear_combination deriv (deriv y) t*e - deriv y t*f)).resolve_right b
  have v : w 3 = 0 := (mul_eq_zero.mp (show w 3 *
      (deriv x t * deriv (deriv y) t - deriv y t * deriv (deriv x) t) = 0 by
      linear_combination deriv x t*f - deriv (deriv x) t*e)).resolve_right b
  have r : w 4 = 0 := by simpa [u,v] using d
  funext i
  fin_cases i <;> first | exact a | exact c | exact u | exact v | exact r

theorem coeff_positive (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y)
    (b : bent x y t) (z : flatAt (form (basis x y) w) t)
    (s : w ∈ sectionK l h) (p : 0 < l) : 0 < w 0 ∧ 0 < w 1 := by
  obtain ⟨q,i,j,d,e⟩ := s
  have a : 0 < w 0 := by
    by_contra! f
    have k := le_antisymm f i
    rw [k,mul_zero] at e
    have u := no_line m n b z k (le_antisymm e j)
    simp [u] at q
  exact ⟨a,lt_of_lt_of_le (mul_pos (sq_pos_of_pos p) a) d⟩

theorem no_stationary (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y)
    (b : bent x y t) (z : flatAt (form (basis x y) w) t)
    (u : 0 < w 0) (v : 0 < w 1) : gx w x t ≠ 0 ∨ gy w y t ≠ 0 := by
  by_contra! h
  have e := z.second m n
  rw [h.1,h.2,zero_mul,zero_mul,add_zero,add_zero] at e
  have q : 0 < w 0 * deriv x t ^ 2 + w 1 * deriv y t ^ 2 := by
    by_cases k : deriv x t = 0
    · have j : deriv y t ≠ 0 := fun f => b (by rw [k,f,zero_mul,zero_mul,sub_zero])
      exact add_pos_of_nonneg_of_pos (by positivity) (mul_pos v (sq_pos_of_ne_zero j))
    exact add_pos_of_pos_of_nonneg (mul_pos u (sq_pos_of_ne_zero k)) (by positivity)
  exact (mul_pos (by norm_num : (0:ℝ)<2) q).ne' e

def ox (w : Wt) := -w 2 / (2*w 0)
def oy (w : Wt) := -w 3 / (2*w 1)
def size (w : Wt) := w 0 * ox w ^ 2 + w 1 * oy w ^ 2 - w 4

theorem ox_eq (u : 0 < w 0) : 2*w 0*ox w + w 2 = 0 := by
  unfold ox
  field_simp
  ring

theorem oy_eq (u : 0 < w 1) : 2*w 1*oy w + w 3 = 0 := by
  unfold oy
  field_simp
  ring

theorem form_sq (u : 0 < w 0) (v : 0 < w 1) (x y : ℝ → ℝ) (s : ℝ) :
    form (basis x y) w s = w 0 * (x s-ox w)^2 + w 1 * (y s-oy w)^2 - size w := by
  rw [eval_form,size]
  linear_combination x s * ox_eq u + y s * oy_eq v

theorem size_pos (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y)
    (b : bent x y t) (z : flatAt (form (basis x y) w) t)
    (u : 0 < w 0) (v : 0 < w 1) : 0 < size w := by
  have e := z 0
  rw [iteratedDeriv_zero,form_sq u v,sub_eq_zero] at e
  rw [← e]
  rcases no_stationary m n b z u v with k|k
  · have a : x t ≠ ox w := fun f => k (by rw [gx,f,ox_eq u])
    exact add_pos_of_pos_of_nonneg (mul_pos u (sq_pos_of_ne_zero (sub_ne_zero.mpr a))) (by positivity)
  have a : y t ≠ oy w := fun f => k (by rw [gy,f,oy_eq v])
  exact add_pos_of_nonneg_of_pos (by positivity) (mul_pos v (sq_pos_of_ne_zero (sub_ne_zero.mpr a)))

end
end EpsNets3D.TwoB.Carrier
