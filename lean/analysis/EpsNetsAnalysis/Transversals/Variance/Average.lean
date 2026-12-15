module

public import Mathlib.Analysis.Convex.Topology
public import Mathlib.Analysis.LocallyConvex.Separation
public import Mathlib.Analysis.InnerProductSpace.Dual
public import Mathlib.Analysis.Convex.Radon
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

def Mass (P : Finset H) (w : H → ℝ) : Prop :=
  (∀ x ∈ P, 0 ≤ w x) ∧ ∑ x ∈ P, w x = 1

def mean (P : Finset H) (w : H → ℝ) : H := ∑ x ∈ P, w x • x

def energy (P : Finset H) (w : H → ℝ) : ℝ := ∑ x ∈ P, w x * ‖x‖^2

def spread (P : Finset H) (w : H → ℝ) (c : H) : ℝ :=
  ∑ x ∈ P, w x * ‖x-c‖^2

def Obstruction (P C : Finset H) : Prop :=
  ∃ w z, Mass P w ∧ Mass C z ∧ mean P w = mean C z ∧
    spread C z (mean P w) ≤ spread P w (mean P w)

-- 半径平方暂许任意实数。参考集非空时严格正由任一命中点推出。
def Splits (P C : Finset H) : Prop :=
  ∃ c : H, ∃ r : ℝ, (∀ x ∈ P, ‖x-c‖^2 < r) ∧ ∀ y ∈ C, r < ‖y-c‖^2

variable {w z : H → ℝ}

omit [NormedAddCommGroup H] [InnerProductSpace ℝ H] in
theorem Mass.some (h : Mass P w) : ∃ x ∈ P, 0 < w x := by
  by_contra! k
  have a := sum_nonpos k
  linarith [h.2]

theorem Mass.identity (h : Mass P w) (c : H) :
    spread P w c = energy P w - 2*inner ℝ (mean P w) c + ‖c‖^2 := by
  unfold spread energy mean
  simp_rw [norm_sub_sq_real, mul_add, mul_sub, sum_add_distrib, sum_sub_distrib]
  rw [← sum_mul, h.2, one_mul, sum_inner, mul_sum]
  congr 2
  apply sum_congr rfl
  intro x _
  rw [real_inner_smul_left]
  ring

theorem Mass.shift (h : Mass P w) (c : H) :
    spread P w c = ‖mean P w-c‖^2 + spread P w (mean P w) := by
  rw [h.identity, h.identity, norm_sub_sq_real, real_inner_self_eq_norm_sq]
  ring

theorem obstruction_iff : Obstruction P C ↔
    ∃ w z, Mass P w ∧ Mass C z ∧ mean P w = mean C z ∧ energy C z ≤ energy P w := by
  unfold Obstruction
  refine exists_congr fun w => exists_congr fun z => and_congr_right fun h =>
    and_congr_right fun g => and_congr_right fun e => ?_
  rw [h.identity, g.identity, e]
  constructor <;> intro t <;> linarith

omit [InnerProductSpace ℝ H] in
theorem Mass.lt (h : Mass P w) (a : ∀ x ∈ P, ‖x-c‖^2 < r) :
    spread P w c < r := by
  obtain ⟨x,b,p⟩ := h.some
  calc
    _ < ∑ y ∈ P, w y * r := sum_lt_sum
      (fun y hy => mul_le_mul_of_nonneg_left (a y hy).le (h.1 y hy))
      ⟨x,b,mul_lt_mul_of_pos_left (a x b) p⟩
    _ = r := by rw [← sum_mul,h.2,one_mul]

omit [InnerProductSpace ℝ H] in
theorem Mass.gt (h : Mass P w) (a : ∀ x ∈ P, r < ‖x-c‖^2) :
    r < spread P w c := by
  obtain ⟨x,b,p⟩ := h.some
  calc
    _ = ∑ y ∈ P, w y * r := by rw [← sum_mul,h.2,one_mul]
    _ < _ := sum_lt_sum
      (fun y hy => mul_le_mul_of_nonneg_left (a y hy).le (h.1 y hy))
      ⟨x,b,mul_lt_mul_of_pos_left (a x b) p⟩

theorem Obstruction.reject (h : Obstruction P C) : ¬ Splits P C := by
  obtain ⟨w,z,a,b,e,s⟩ := obstruction_iff.mp h
  rintro ⟨c,r,f,g⟩
  have u := (a.lt f).trans (b.gt g)
  rw [a.identity,b.identity,e] at u
  linarith

end
end EpsNets3D.Transversals.Variance
