module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Analysis.Real.Sqrt

@[expose] public section

namespace EpsNets3D.Transversals.Tangent
noncomputable section
open scoped Classical
open Finset

variable {x y z m r L D : ℝ} {n : ℕ}

theorem separated (hx : x < y) (hz : y < z)
    (hp : |y-m| ≤ r) (hu : r ≤ |x-m|) (hv : r ≤ |z-m|) :
    2*r ≤ z-x := by
  rcases le_abs.mp hu with h|h <;> rcases le_abs.mp hv with k|k <;>
    linarith [abs_le.mp hp]

-- 允许两侧边界取等，因而同一估计适用于开、闭弦。
theorem chord_packing (X : ℕ → ℝ) (hs : ∀ i ≤ n, X i < X (i+1))
    (hp : ∀ i < n, ∃ m r : ℝ, L ≤ r ∧ |X (i+1)-m| ≤ r ∧ r ≤ |X i-m| ∧
      r ≤ |X (i+2)-m|) :
    (n : ℝ)*L ≤ X (n+1)-X 0 := by
  have step (k : ℕ) (hk : k ≤ n) :
      2*(k:ℝ)*L ≤ X k+X (k+1)-(X 0+X 1) := by
    induction k with
    | zero => simp
    | succ i ih =>
      obtain ⟨m,r,hr,hu,hv,hw⟩ := hp i hk
      have he := separated (hs i (by omega)) (hs (i+1) hk) hu hv hw
      push_cast
      linarith only [ih (by omega),he,hr]
  linarith only [step n le_rfl,hs 0 (Nat.zero_le _),hs n le_rfl]

theorem chord_square (X : ℕ → ℝ) (hs : ∀ i ≤ n, X i < X (i+1))
    (hd : X (n+1)-X 0 ≤ D)
    (hp : ∀ i < n, ∃ m r : ℝ, L ≤ r^2 ∧ |X (i+1)-m| ≤ r ∧ r ≤ |X i-m| ∧
      r ≤ |X (i+2)-m|) :
    (n : ℝ)^2*L ≤ D^2 := by
  by_cases hl : L ≤ 0
  · exact (mul_nonpos_of_nonneg_of_nonpos (sq_nonneg _) hl).trans (sq_nonneg _)
  have he : (n : ℝ)*Real.sqrt L ≤ D := by
    refine (chord_packing X hs ?_).trans hd
    intro i hi
    obtain ⟨m,r,hr,hu,hv,hw⟩ := hp i hi
    exact ⟨m,r,(Real.sqrt_le_iff.mpr ⟨(abs_nonneg _).trans hu,hr⟩),hu,hv,hw⟩
  have h := pow_le_pow_left₀ (by positivity) he 2
  rwa [mul_pow,Real.sq_sqrt (le_of_not_ge hl)] at h

theorem disjoint_gaps (U V : ℕ → ℝ)
    (h : ∀ i < n, L ≤ V i-U i) (ho : ∀ i < n, V i ≤ U (i+1)) :
    (n : ℝ)*L ≤ U n-U 0 := by
  induction n with
  | zero => simp
  | succ n ih =>
    have he := ih (fun i hi => h i (by omega)) (fun i hi => ho i (by omega))
    push_cast
    linarith only [he,h n (by omega),ho n (by omega)]

theorem sparse_step {M : ℝ} (hm : 0 ≤ M) (U V : ℕ → ℝ)
    (h : ∀ i < 62, M+4 ≤ V i-U i) (ho : ∀ i < 62, V i ≤ U (i+1)) :
    8*max 24 M ≤ U 62-U 0 := by
  have he := disjoint_gaps U V h ho
  norm_num at he
  rcases le_total M 24 with h|h
  · rw [max_eq_left h]
    linarith
  rw [max_eq_right h]
  linarith

end
end EpsNets3D.Transversals.Tangent
