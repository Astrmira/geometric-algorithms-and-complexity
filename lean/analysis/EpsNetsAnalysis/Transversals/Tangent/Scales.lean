module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Analysis.SpecialFunctions.Pow.Real
public import Mathlib.Algebra.BigOperators.Ring.Finset

@[expose] public section

namespace EpsNets3D.Transversals.Tangent
noncomputable section
open scoped Classical
open Finset Real

variable {G C B u v : ℝ}

def dy (u : ℝ) := (2:ℝ)^u
def radius (G C : ℝ) := dy (-(3*G/4+C)/2-3)
def gap (G : ℝ) := dy (-G/3)

theorem dx_pos (u : ℝ) : 0 < dy u := by unfold dy; positivity

theorem dx_mono : dy u ≤ dy v ↔ u ≤ v :=
  rpow_le_rpow_left_iff (by norm_num : (1:ℝ) < 2)

theorem dx_add (u v : ℝ) : dy (u+v) = dy u*dy v := rpow_add (by norm_num) _ _

theorem dx_sq (u : ℝ) : dy u^2 = dy (u+u) := by rw [dx_add,pow_two]

theorem dx_zero : dy 0 = 1 := rpow_zero _

theorem unit (n : ℕ) : dy n = 2^n := rpow_natCast _ _

theorem radius_bound (hg : 192 ≤ G) (hc : 0 ≤ C) (hm : C ≤ G) :
    2*dy (-G) ≤ radius G C ∧ radius G C ≤ gap G/2 := by
  have hu : dy 1 = 2 := rpow_one _
  unfold radius gap
  constructor
  · rw [← hu,← dx_add,dx_mono,hu]
    linarith
  rw [le_div_iff₀ (by norm_num),← hu,← dx_add,dx_mono,hu]
  linarith

theorem central (hg : 192 ≤ G) (hb : 0 ≤ B) (hc : B ≤ C) :
    let h := dy (-3*G/4-B)
    h ≤ 1 ∧ 64*radius G C^2 ≤ h ∧ 64*h ≤ gap G^2 := by
  have h6 : dy 6 = 64 := by have h := unit 6; norm_num at h; exact h
  dsimp only
  unfold radius gap
  rw [← dx_zero,← h6,dx_sq,dx_sq,← dx_add,← dx_add,dx_mono,dx_mono,dx_mono]
  exact ⟨by linarith,by linarith,by linarith⟩

theorem late (hg : 192 ≤ G) (hb : C+G ≤ B) :
    16*dy (-3*G/4-B) ≤ radius G C^2 := by
  have h4 : dy 4 = 16 := by have h := unit 4; norm_num at h; exact h
  unfold radius
  rw [← h4,← dx_add,dx_sq,dx_mono]
  linarith

theorem early (hg : 192 ≤ G) (hb : B ≤ -G) : 2 < dy (-3*G/4-B) := by
  have hu : dy 1 = 2 := rpow_one _
  rw [← hu]
  exact lt_of_not_ge fun h => (by linarith [dx_mono.mp h])

def jump (G : ℝ) (k : ℕ) := dy ((k:ℝ)-G*3^k)

theorem halve (hg : 1 ≤ G) (k : ℕ) : 2*jump G (k+1) ≤ jump G k := by
  have hu : dy 1 = 2 := rpow_one _
  have h₁ : 1 ≤ G*3^k := one_le_mul_of_one_le_of_one_le hg (one_le_pow₀ (by norm_num))
  unfold jump
  rw [← hu,← dx_add,dx_mono,pow_succ]
  push_cast
  linarith

theorem internal (hg : 1 ≤ G) (n : ℕ) :
    ∑ k ∈ range n, jump G k ≤ 2*dy (-G) := by
  have h (m : ℕ) : (∑ k ∈ range m, jump G k) + 2*jump G m ≤ 2*dy (-G) := by
    induction m with
    | zero => simp [jump]
    | succ m ih =>
      rw [sum_range_succ]
      linarith only [ih,halve hg m]
  linarith only [h n,show 0 < jump G n from dx_pos _]

theorem span (S : ℕ → ℝ) (h : S 0 = 0) (he : ∀ i, S (i+1) = 2*S i+192*3^i)
    (j : ℕ) : S j = 192*(3^j-2^j) := by
  induction j with
  | zero => simp [h]
  | succ j ih => rw [he,ih,pow_succ,pow_succ]; ring

end
end EpsNets3D.Transversals.Tangent
