module

public import EpsNetsAnalysis.Transversals.Curvature.Circle

@[expose] public section

namespace EpsNets3D.Transversals.Critical
noncomputable section
open scoped Classical
open Finset Curvature Real

variable {A B p q P Q x y z w : ℝ}

def circle (p q x y z w : ℝ) : Prop :=
  norm2 p q = 1 ∧ norm2 (p+x) (q+y) = 1 ∧ norm2 (p+z) (q+w) = 1

theorem directed (hA : 0 < A) (h : A < B) (x y : ℝ) :
    norm2 (A*x) (B*y) ≤ B^2*norm2 x y ∧
      (x ≠ 0 → norm2 (A*x) (B*y) < B^2*norm2 x y) := by
  have hb : A^2 < B^2 := by nlinarith
  unfold norm2
  constructor
  · linarith only [mul_le_mul_of_nonneg_right hb.le (sq_nonneg x)]
  intro hx
  linarith only [mul_lt_mul_of_pos_right hb (sq_pos_of_ne_zero hx)]

theorem scaled_equation (ha : circle P Q (A*x) (B*y) (A*z) (B*w)) :
    norm2 (A*x) (B*y)*norm2 (A*z) (B*w)*norm2 (A*(z-x)) (B*(w-y)) =
      (A*B)^2*(4*area x y z w^2) := by
  rw [mul_sub A,mul_sub B,circle_prod ha.1 ha.2.1 ha.2.2]
  unfold area
  ring

theorem strict_area (ha : 0 < A) (hb : A < B) (hs : area x y z w ≠ 0)
    (hc : circle p q x y z w) (hd : circle P Q (A*x) (B*y) (A*z) (B*w)) :
    A < B^2 := by
  have hB := ha.trans hb
  have h₁ : 0 < norm2 x y := by
    unfold norm2
    rcases eq_or_ne x 0 with h|h
    · have : y ≠ 0 := by intro e; exact hs (by simp [area,e,h])
      positivity
    positivity
  have h₂ : 0 < norm2 z w := by
    unfold norm2
    rcases eq_or_ne z 0 with h|h
    · have : w ≠ 0 := by intro e; exact hs (by simp [area,e,h])
      positivity
    positivity
  have h₃ : 0 < norm2 (z-x) (w-y) := by
    have ht := circle_prod hc.1 hc.2.1 hc.2.2
    exact pos_of_mul_pos_right (by rw [ht]; positivity :
      0 < norm2 x y * norm2 z w * norm2 (z-x) (w-y)) (by positivity)
  have nn (x y : ℝ) : 0 ≤ norm2 (A*x) (B*y) := add_nonneg (sq_nonneg _) (sq_nonneg _)
  have hu : norm2 (A*x) (B*y)*norm2 (A*z) (B*w) <
      (B^2*norm2 x y)*(B^2*norm2 z w) := by
    rcases eq_or_ne x 0 with e|e
    · have hz : z ≠ 0 := by intro r; exact hs (by simp [area,r,e])
      exact (mul_le_mul_of_nonneg_right (directed ha hb x y).1 (nn z w)).trans_lt
        (mul_lt_mul_of_pos_left ((directed ha hb z w).2 hz) (by positivity))
    exact (mul_le_mul_of_nonneg_left (directed ha hb z w).1 (nn x y)).trans_lt
      (mul_lt_mul_of_pos_right ((directed ha hb x y).2 e) (by positivity))
  have hu' := (mul_le_mul_of_nonneg_left (directed ha hb (z-x) (w-y)).1
    (mul_nonneg (nn x y) (nn z w))).trans_lt
    (mul_lt_mul_of_pos_right hu (by positivity))
  rw [scaled_equation hd,← circle_prod hc.1 hc.2.1 hc.2.2] at hu'
  by_contra! hn
  have hm := pow_le_pow_left₀ (by positivity : 0 ≤ B^2) hn 2
  linarith only [hu',mul_le_mul_of_nonneg_right hm
    (show 0 ≤ B^2*norm2 x y*norm2 z w*norm2 (z-x) (w-y) by positivity)]

theorem swap (hc : circle p q x y z w) : circle q p y x w z := by
  simpa only [circle,norm2,add_comm] using hc

-- 交换两轴及两条椭圆，第二个严格界由同一个方向的证明推出。
theorem three_points (ha : 0 < A) (hb : A < B) (hs : area x y z w ≠ 0)
    (hc : circle p q x y z w) (hd : circle P Q (A*x) (B*y) (A*z) (B*w)) :
    A < B^2 ∧ A^2 < B := by
  have hB := ha.trans hb
  have hc' : circle q p ((1/B)*(B*y)) ((1/A)*(A*x)) ((1/B)*(B*w)) ((1/A)*(A*z)) := by
    simpa only [one_div,inv_mul_cancel_left₀ hB.ne',inv_mul_cancel_left₀ ha.ne'] using swap hc
  have hs' : area (B*y) (A*x) (B*w) (A*z) ≠ 0 := by
    rw [show area (B*y) (A*x) (B*w) (A*z) = -(A*B)*area x y z w by unfold area; ring]
    exact mul_ne_zero (neg_ne_zero.mpr (mul_ne_zero ha.ne' hB.ne')) hs
  have hi := strict_area (by positivity : 0 < 1/B) (one_div_lt_one_div_of_lt ha hb)
    hs' (swap hd) hc'
  field_simp at hi
  exact ⟨strict_area ha hb hs hc hd,hi⟩

theorem secant_limit {t s : ℝ} (ht : 0 < t) (hs : area x y z w ≠ 0)
    (hc : circle p q x y z w)
    (hd : circle P Q (exp (-s-t)*x) (exp (-s+t)*y) (exp (-s-t)*z) (exp (-s+t)*w)) :
    |s| < 3*t := by
  have hq := three_points (exp_pos (-s-t)) (exp_lt_exp.mpr (show -s-t < -s+t by linarith))
    hs hc hd
  rw [pow_two,pow_two,← exp_add,← exp_add,exp_lt_exp,exp_lt_exp] at hq
  exact abs_lt.mpr (by constructor <;> linarith [hq.1,hq.2])

theorem outer_slope {t l : ℝ} (ht : 0 < t) (hl : 3 ≤ |l|) (hs : area x y z w ≠ 0)
    (hc : circle p q x y z w)
    (hd : circle P Q (exp (-(l*t)-t)*x) (exp (-(l*t)+t)*y)
      (exp (-(l*t)-t)*z) (exp (-(l*t)+t)*w)) : False := by
  have h := secant_limit ht hs hc hd
  rw [abs_mul, abs_of_pos ht] at h
  exact h.not_ge (mul_le_mul_of_nonneg_right hl ht.le)

end
end EpsNets3D.Transversals.Critical
