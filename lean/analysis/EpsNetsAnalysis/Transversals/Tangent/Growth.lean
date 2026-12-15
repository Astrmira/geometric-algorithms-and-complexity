module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Algebra.Order.Ring.Pow

@[expose] public section

namespace EpsNets3D.Transversals.Tangent
noncomputable section
open scoped Classical
open Finset

variable {n : ℕ} {η a b c d e L M X Y U V ρ : ℝ}

-- 离散增长沿选出的互不交细块迭代，不要求这些块覆盖整个区间。
theorem accumulated (x : ℕ → ℝ) (he : 0 ≤ η) (hx : 0 ≤ x 0)
    (hg : ∀ i < n, (1+η)*x i ≤ x (i+1)) :
    (1+n*η)*x 0 ≤ x n := by
  have hu : (1+η)^n*x 0 ≤ x n := by
    induction n with
    | zero => simp
    | succ i ih =>
      rw [pow_succ',mul_assoc]
      exact (mul_le_mul_of_nonneg_left (ih fun j hj => hg j (by omega)) (by positivity)).trans
        (hg i (by omega))
  exact (mul_le_mul_of_nonneg_right (one_add_mul_le_pow (by linarith : -2 ≤ η) n) hx).trans hu

theorem falling_step (he : 0 ≤ η) (hi : b ≤ a)
    (hs : 2*η*a+6 ≤ 3*(a-b)) : (1+2*η/3)*b ≤ a := by
  linarith only [mul_le_mul_of_nonneg_left hi he,hs]

theorem falling_contradiction (x : ℕ → ℝ) (h : 0 < η) (hn : 8 ≤ (n : ℝ)*η)
    (hx : 0 ≤ x 0) (hg : ∀ i < n, x i ≤ x (i+1) ∧
      2*η*x (i+1)+6 ≤ 3*(x (i+1)-x i))
    (ha : L ≤ x 0) (hb : -L+6 ≤ -x n+3*x 0) : False := by
  have hq := accumulated x (by positivity : 0 ≤ 2*η/3) hx
    (n := n) fun i hi => falling_step h.le (hg i hi).1 (hg i hi).2
  linarith only [mul_le_mul_of_nonneg_right hn hx,hq,ha,hb,hx]

theorem rising_step (he : 0 < η) (ha : 0 < a) (hb : a ≤ 1-2*η)
    (hρ : ρ ≤ 1+(1-a)/a) (hX : 7 ≤ U) (hU : U ≤ a*X)
    (hz : X+7-ρ ≤ V) (hc : V-U ≤ Y-X) :
    ρ ≤ 2*X/7 ∧ 6*X/7 ≤ V ∧ (1+η)*X ≤ Y := by
  have hh : 7 ≤ X := by
    have hp : 0 < X := pos_of_mul_pos_right (by linarith : 0 < a*X) ha.le
    linarith [mul_le_mul_of_nonneg_right hb hp.le,mul_pos he hp]
  have hu : 1/a ≤ X/7 := by
    apply (div_le_iff₀ ha).mpr
    linarith
  have hi : ρ ≤ 1+(1-a)*X/7 := by
    linarith [mul_le_mul_of_nonneg_left hu (show 0 ≤ 1-a by linarith),
      show (1-a)/a = (1-a)*(1/a) by ring]
  refine ⟨by linarith,by linarith,?_⟩
  linarith [mul_le_mul_of_nonneg_right hb (by linarith : 0 ≤ X),
    mul_nonneg he.le (by linarith : 0 ≤ X)]

theorem rising_contradiction (x : ℕ → ℝ) (h : 0 < η) (hn : 8 ≤ (n : ℝ)*η)
    (hx : 0 ≤ x 0) (hg : ∀ i < n, (1+η)*x i ≤ x (i+1))
    (ha : 0 ≤ L) (hb : L ≤ x 0) (hr : ρ ≤ 2*L/7)
    (hc : M ≤ x 0) (hv : 6*x n/7 ≤ V)
    (he : L-M+7 ≤ x 0-V+ρ) : False := by
  have hq := accumulated x h.le hx hg
  linarith only [mul_le_mul_of_nonneg_right hn hx,hq,ha,hb,hr,hc,hv,he,hx]

theorem charge {D A B C : ℝ} (h₁ : 126^2/8*A ≤ D^2)
    (h₂ : D^2 ≤ 8*B) (h₃ : B ≤ 2*C) (ha : 0 ≤ A) :
    64*A ≤ C := by linarith

end
end EpsNets3D.Transversals.Tangent
