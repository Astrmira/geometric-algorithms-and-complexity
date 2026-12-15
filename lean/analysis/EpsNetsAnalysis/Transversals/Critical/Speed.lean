module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Critical
noncomputable section
open scoped Classical
open Finset

variable {a b c d e f ε u : ℝ}

def graph (a b c t : ℝ) := a*t+b*t^2+c*t^3

def error (a b c d e f t : ℝ) := 2*graph d e f t - (graph a b c t)^2

theorem first_coeff (a b c : ℝ) :
    a = 9*graph a b c (1/3)-9/2*graph a b c (2/3)+graph a b c 1 := by
  unfold graph
  ring

theorem fourth_coeff (a b c d e f : ℝ) :
    let h := error a b c d e f;
    -(b^2+2*a*c) =
      -1674*h (1/6)+3699*h (2/6)-4356*h (3/6)+2889*h (4/6)-1026*h (5/6)+153*h 1 := by
  dsimp only [error,graph]
  ring

theorem sixth_coeff (a b c d e f : ℝ) :
    let h := error a b c d e f;
    -c^2 = -1944/5*h (1/6)+972*h (2/6)-1296*h (3/6)+972*h (4/6)-1944/5*h (5/6)+324/5*h 1 := by
  dsimp only [error,graph]
  ring

theorem interpolation (hx : ∀ t : ℝ, 0 ≤ t → t ≤ 1 → |graph a b c t| ≤ 1)
    (he : ∀ t : ℝ, 0 ≤ t → t ≤ 1 → |error a b c d e f t| ≤ 2*ε) :
    |a| ≤ 20 ∧ |b^2+2*a*c| ≤ 2^15*ε ∧ c^2 ≤ 2^14*ε := by
  have ha : |a| ≤ 20 := by
    apply abs_le.mpr
    constructor <;> linarith only [first_coeff a b c,
      abs_le.mp (hx (1/3) (by norm_num) (by norm_num)),
      abs_le.mp (hx (2/3) (by norm_num) (by norm_num)),
      abs_le.mp (hx 1 (by norm_num) le_rfl)]
  have h₁ := abs_le.mp (he (1/6) (by norm_num) (by norm_num))
  have h₂ := abs_le.mp (he (2/6) (by norm_num) (by norm_num))
  have h₃ := abs_le.mp (he (3/6) (by norm_num) (by norm_num))
  have h₄ := abs_le.mp (he (4/6) (by norm_num) (by norm_num))
  have h₅ := abs_le.mp (he (5/6) (by norm_num) (by norm_num))
  have h₆ := abs_le.mp (he 1 (by norm_num) le_rfl)
  have hf := fourth_coeff a b c d e f
  have hg := sixth_coeff a b c d e f
  dsimp only at hf hg
  refine ⟨ha,abs_le.mpr ⟨?_,?_⟩,?_⟩ <;> linarith

theorem coefficients (hε : ε ≤ 1/2^50)
    (hx : ∀ t : ℝ, 0 ≤ t → t ≤ 1 → |graph a b c t| ≤ 1)
    (he : ∀ t : ℝ, 0 ≤ t → t ≤ 1 → |error a b c d e f t| ≤ 2*ε) :
    |b| ≤ 1/64 ∧ |c| ≤ 1/2^18 := by
  obtain ⟨ha,hb,hc⟩ := interpolation hx he
  have hj : |c| ≤ 1/2^18 := abs_le_of_sq_le_sq (by linarith) (by norm_num)
  have hk : |a*c| ≤ 20*(1/2^18) := by
    rw [abs_mul]
    exact mul_le_mul ha hj (abs_nonneg _) (by norm_num)
  exact ⟨abs_le_of_sq_le_sq (by linarith [abs_le.mp hb,abs_le.mp hk]) (by norm_num),hj⟩

-- 不输入任何速度下界，近抛物线条件本身迫使整段参数速度接近一。
theorem positive_speed (hε : ε ≤ 1/2^50)
    (hx : ∀ t : ℝ, 0 ≤ t → t ≤ 1 → |graph a b c t| ≤ 1)
    (he : ∀ t : ℝ, 0 ≤ t → t ≤ 1 → |error a b c d e f t| ≤ 2*ε)
    (h : graph a b c 1 = 1) (hu : 0 ≤ u) (hv : u ≤ 1) :
    |a+2*b*u+3*c*u^2-1| < 1/10 := by
  obtain ⟨hb,hc⟩ := coefficients hε hx he
  have hi : |b*u| ≤ 1/64 := by
    rw [abs_mul,abs_of_nonneg hu]
    exact (mul_le_of_le_one_right (abs_nonneg b) hv).trans hb
  have hj : |c*u^2| ≤ 1/2^18 := by
    rw [abs_mul,abs_of_nonneg (sq_nonneg u)]
    exact (mul_le_of_le_one_right (abs_nonneg c) (pow_le_one₀ hu hv)).trans hc
  simp only [graph,one_pow,mul_one] at h
  apply abs_lt.mpr
  constructor <;> linarith only [h,abs_le.mp hb,abs_le.mp hc,abs_le.mp hi,abs_le.mp hj]

end
end EpsNets3D.Transversals.Critical
