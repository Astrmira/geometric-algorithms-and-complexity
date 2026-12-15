module

public import EpsNetsAnalysis.Transversals.Slice.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


theorem int_gap {z : ℤ} (e : z ≠ 0) : (1:ℝ) ≤ |(z:ℝ)| := by
  exact_mod_cast Int.one_le_abs e

theorem short_abs (h : Short b x) : |x| ≤ base b := by
  obtain ⟨a,c,p,v,_,rfl⟩ := h
  rw [abs_div,Nat.abs_cast]
  have w : |(a:ℝ)| < base b := by unfold base; exact_mod_cast p
  exact (div_le_self (abs_nonneg _) (show (1:ℝ) ≤ c by exact_mod_cast v)).trans w.le

theorem short_min (h : Short b x) (p : 0 < x) : 1 ≤ x*base b := by
  obtain ⟨a,c,_,v,u,rfl⟩ := h
  have cp : 0 < (c:ℝ) := by positivity
  have g : 0 < (a:ℝ) := (div_pos_iff_of_pos_right cp).mp p
  have m := int_gap (show a≠0 by exact_mod_cast g.ne')
  rw [abs_of_pos g] at m
  have w : (c:ℝ) < base b := by unfold base; exact_mod_cast u
  apply m.trans
  rw [div_mul_eq_mul_div,le_div_iff₀ cp]
  exact mul_le_mul_of_nonneg_left w.le g.le

theorem short_gap (h : Short b x) (p : Short b y) (e : x ≠ y) : 1 ≤ |x-y| * base b^2 := by
  obtain ⟨a,c,_,v,u,rfl⟩ := h
  obtain ⟨r,d,_,g,w,rfl⟩ := p
  have m : a*(d:ℤ)-r*c ≠ 0 := by
    intro z
    apply e
    rw [div_eq_div_iff (by positivity) (by positivity)]
    exact_mod_cast sub_eq_zero.mp z
  have q := int_gap m
  push_cast at q
  rw [mul_comm (r:ℝ) (c:ℝ)] at q
  have i : (c:ℝ)*d ≤ base b^2 := by
    unfold base
    rw [sq]
    exact mul_le_mul (by exact_mod_cast u.le) (by exact_mod_cast w.le) (by positivity) (by positivity)
  rw [div_sub_div _ _ (by positivity : (c:ℝ) ≠ 0) (by positivity : (d:ℝ) ≠ 0),abs_div,abs_of_pos (by positivity : 0 < (c:ℝ)*d)]
  apply q.trans
  rw [div_mul_eq_mul_div,le_div_iff₀ (by positivity)]
  exact mul_le_mul_of_nonneg_left i (abs_nonneg _)

theorem short_unique (t : 1 ≤ b) (h : Short b x) (p : Short b y)
    (u : |z-x| < thin b) (v : |z-y| < thin b) : x=y := by
  by_contra w
  have g := short_gap h p w
  have a := base_pos b
  have i : |x-y| < 2*thin b := by
    rw [abs_lt] at u v ⊢
    constructor <;> linarith
  have q := g.trans_lt (mul_lt_mul_of_pos_right i (by positivity : 0 < base b^2))
  unfold thin at q
  field_simp at q
  nlinarith [base_two t]


end
end EpsNets3D.Transversals.Slice
