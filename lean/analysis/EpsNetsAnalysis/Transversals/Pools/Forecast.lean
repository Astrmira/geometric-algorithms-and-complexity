module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Algebra.BigOperators.Intervals
public import Mathlib.Algebra.BigOperators.Ring.Finset

@[expose] public section

namespace EpsNets3D.Transversals.Pools
noncomputable section
open scoped Classical
open Finset

variable {X Y B : Type} [Fintype X] [Fintype Y] [Fintype B]

-- 在每个可见前缀上按真实权重估计各类别的占比，允许权重为零的前缀。
def Calibrated (w : X → ℝ) (Z : X → B) (p : X → Y) (q : X → B → ℝ) : Prop :=
  ∀ (y : Y) (b : B), (∑ x, if p x = y then w x * q x b else 0) =
      ∑ x, if p x = y ∧ Z x = b then w x else 0

def energy (w : X → ℝ) (q : X → B → ℝ) :=
  ∑ b, ∑ x, w x * (q x b)^2

def error (w : X → ℝ) (u v : X → B → ℝ) :=
  ∑ b, ∑ x, w x * (u x b - v x b)^2

variable {w : X → ℝ} {Z : X → B} {p r : X → Y} {u v : X → B → ℝ}

omit [Fintype B] in
theorem Calibrated.test (a : Calibrated w Z p u) (f : Y → ℝ) (b : B) :
    (∑ x, w x * u x b * f (p x)) = ∑ x, if Z x = b then w x * f (p x) else 0 := by
  have h := sum_congr (s₁:=univ) (s₂:=univ) rfl
    (fun y _ => congrArg (fun t => t * f y) (a y b))
  simp only [sum_mul,ite_mul,zero_mul] at h
  rw [sum_comm,sum_comm (s:=univ) (t:=univ) (f:=fun y x =>
    if p x = y ∧ Z x = b then w x * f y else 0)] at h
  simpa [ite_and] using h

theorem drop (a : Calibrated w Z p u) (d : Calibrated w Z r v)
    (c : Y → Y) (h : ∀ x, c (p x) = r x) (k : Y → B → ℝ) (e : ∀ x, v x = k (r x)) :
    error w u v = energy w u - energy w v := by
  unfold error energy
  rw [← sum_sub_distrib]
  apply sum_congr rfl
  intro b _
  have f := a.test (fun y => k (c y) b) b
  have g := d.test (fun y => k y b) b
  simp only [h] at f
  have z := f.trans g.symm
  have t : (∑ x, w x * u x b * v x b) = ∑ x, w x * (v x b)^2 := by
    simpa only [e,pow_two,mul_assoc] using z
  calc
    _ = (∑ x, w x * (u x b)^2) + (∑ x, w x * (v x b)^2)
        - 2 * ∑ x, w x * u x b * v x b := by
      rw [mul_sum,← sum_add_distrib,← sum_sub_distrib]
      apply sum_congr rfl
      intro x _
      ring
    _ = _ := by rw [t];ring

theorem energy_bounds (a : ∀ x, 0 ≤ w x) (u : X → B → ℝ)
    (f : ∀ x b, 0 ≤ u x b ∧ u x b ≤ 1) (s : ∀ x, ∑ b, u x b = 1) :
    0 ≤ energy w u ∧ energy w u ≤ ∑ x, w x := by
  unfold energy
  rw [sum_comm]
  constructor
  · exact sum_nonneg fun x _ => sum_nonneg fun b _ => mul_nonneg (a x) (sq_nonneg _)
  apply sum_le_sum
  intro x _
  calc
    _ ≤ ∑ b, w x*u x b := sum_le_sum fun b _ => mul_le_mul_of_nonneg_left
      (by nlinarith [(f x b).1,(f x b).2]) (a x)
    _ = _ := by rw [← mul_sum,s,mul_one]

-- 逐层消去平方差，适用于任意有限的非均匀权重。
theorem telescoping (n : ℕ) (a : ∀ x, 0 ≤ w x)
    (P : ℕ → X → Y) (Q : ℕ → X → B → ℝ)
    (cal : ∀ i, Calibrated w Z (P i) (Q i))
    (nest : ∀ i, ∃ c : Y → Y, ∀ x, c (P i x) = P (i+1) x)
    (obs : ∀ i, ∃ k : Y → B → ℝ, ∀ x, Q i x = k (P i x))
    (non : ∀ i x b, 0 ≤ Q i x b ∧ Q i x b ≤ 1)
    (mass : ∀ i x, ∑ b, Q i x b = 1) :
    ∑ i ∈ range n, error w (Q i) (Q (i+1)) ≤ ∑ x, w x := by
  have z : ∑ i ∈ range n, error w (Q i) (Q (i+1)) =
      energy w (Q 0) - energy w (Q n) := by
    induction n with
    | zero => simp
    | succ j ih =>
      obtain ⟨c,h⟩ := nest j
      obtain ⟨k,t⟩ := obs (j+1)
      rw [sum_range_succ,ih,drop (cal j) (cal (j+1)) c h k t]
      ring
  rw [z]
  exact (sub_le_self _ (energy_bounds a _ (non n) (mass n)).1).trans
    (energy_bounds a _ (non 0) (mass 0)).2

end
end EpsNets3D.Transversals.Pools
