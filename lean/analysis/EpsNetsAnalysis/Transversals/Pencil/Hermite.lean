module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Data.Nat.Choose.Basic
public import Mathlib.Algebra.BigOperators.Ring.Finset

@[expose] public section

namespace EpsNets3D.Transversals.Pencil
noncomputable section
open scoped Classical
open Finset

variable {a : ℕ → ℝ} {b g H k M : ℝ}

-- 八次多项式在 b 处的泰勒系数，低于 j 的项由二项式系数消去。
def jet (a : ℕ → ℝ) (b : ℝ) (j : ℕ) :=
  ∑ i ∈ range 9, (i.choose j : ℝ)*a i*b^(i-j)

set_option maxHeartbeats 1200000 in
theorem hermite (a : ℕ → ℝ) (b : ℝ) :
    b^8*a 8 = 35*a 0 + 20*(b*a 1) + 10*(b^2*a 2) + 4*(b^3*a 3) + b^4*a 4 -
    35*jet a b 0 + 15*(b*jet a b 1) - 5*(b^2*jet a b 2) + b^3*jet a b 3 := by
  norm_num [jet,sum_range_succ,Nat.choose]
  ring

def Good (a : ℕ → ℝ) (b g H : ℝ) : Prop :=
  (∀ j ≤ 4, g^j * |a j| ≤ H) ∧ ∀ j ≤ 3, g^j * |jet a b j| ≤ H

theorem scaled (hb : 0 < b) (hk : 0 ≤ k)
    (hx : ∀ j ≤ 4, k*b^j * |a j| ≤ M)
    (hy : ∀ j ≤ 3, k*b^j * |jet a b j| ≤ M) :
    k*b^8 * |a 8| ≤ 126*M := by
  have q {u : ℝ} {j : ℕ} (h : k*b^j * |u| ≤ M) : -(M) ≤ k*b^j*u ∧ k*b^j*u ≤ M := by
    apply abs_le.mp
    rwa [abs_mul, abs_of_nonneg (by positivity : 0 ≤ k*b^j)]
  rw [← abs_of_nonneg (by positivity : 0 ≤ k*b^8), ← abs_mul]
  have e := congrArg (k * ·) (hermite a b)
  apply abs_le.mpr
  constructor <;> linarith only [e,q (hx 0 (by decide)),q (hx 1 (by decide)),q (hx 2 (by decide)),
    q (hx 3 (by decide)),q (hx 4 (by decide)),q (hy 0 (by decide)),q (hy 1 (by decide)),
    q (hy 2 (by decide)),q (hy 3 (by decide))]

theorem compare {j : ℕ} {u : ℝ} (hb : 0 < b) (hg : 0 < g)
    (h : g^j * |u| ≤ H) (hj : j ≤ 4) (hr : g ≤ b) :
    g^4*b^j * |u| ≤ b^4*H := by
  have he : g^4*b^j ≤ b^4*g^j := by
    conv_lhs => rw [← Nat.sub_add_cancel hj, pow_add]
    conv_rhs => rw [← Nat.sub_add_cancel hj, pow_add]
    exact (mul_le_mul_of_nonneg_right
      (mul_le_mul_of_nonneg_right (pow_le_pow_left₀ hg.le hr (4-j)) (by positivity : 0 ≤ g^j))
        (by positivity : 0 ≤ b^j)).trans (by exact le_of_eq (by ring))
  exact (mul_le_mul_of_nonneg_right he (abs_nonneg _)).trans
    (by rw [mul_assoc]; exact mul_le_mul_of_nonneg_left h (by positivity))

theorem two_sites (hb : 0 < b) (hg : 0 < g) (ha : Good a b g H) :
    min (b^8) (g^4*b^4) * |a 8| ≤ 126*H := by
  rcases le_total b g with h|h
  · have aux {j : ℕ} {u : ℝ} (e : g^j * |u| ≤ H) : 1*b^j * |u| ≤ H := by
      rw [one_mul]
      exact (mul_le_mul_of_nonneg_right (pow_le_pow_left₀ hb.le h j) (abs_nonneg _)).trans e
    have hq := scaled (a := a) hb (by norm_num : (0:ℝ) ≤ 1)
      (fun j hj => aux (ha.1 j hj)) (fun j hj => aux (ha.2 j hj))
    rw [one_mul] at hq
    exact (mul_le_mul_of_nonneg_right (min_le_left _ _) (abs_nonneg _)).trans hq
  have hq := scaled (a := a) hb (by positivity : 0 ≤ g^4)
    (fun j hj => compare hb hg (ha.1 j hj) hj h)
    (fun j hj => compare hb hg (ha.2 j hj) (by omega) h)
  refine (mul_le_mul_of_nonneg_right (min_le_right _ _) (abs_nonneg _)).trans ?_
  apply (mul_le_mul_iff_right₀ (show 0 < b^4 by positivity)).mp
  linarith only [hq]

end
end EpsNets3D.Transversals.Pencil
