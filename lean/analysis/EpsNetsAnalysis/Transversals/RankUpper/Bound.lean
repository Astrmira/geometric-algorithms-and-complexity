module

public import EpsNetsAnalysis.Transversals.RankUpper.Wave

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

theorem wave_part (p : 0 < D) (v : 0 < z) (l : z ≤ n) (g : w ≤ t) :
    ((wave n D t).eval z)^2 ≤ (((kernel n (gridM D w)).eval z)^2)^(powerK t w) := by
  rw [wave,eval_prod,←prod_pow]
  have e := mem_range.mpr (show w < t+1 by omega)
  rw [←mul_prod_erase _ _ e,eval_pow,pow_right_comm]
  apply mul_le_of_le_one_right (by positivity)
  apply prod_le_one₀ (fun i _ => by positivity)
  intro i _
  rw [eval_pow,pow_right_comm]
  exact pow_le_one₀ (sq_nonneg _) (kernel_bounds (grid_pos p _) v l).1

theorem wave_bound (p : 0 < D) (v : 0 < z) (l : z ≤ n) (g : w ≤ t)
    (b : n ≤ D^2*4^t) (r : span4 t w * u ≤ z) (e : 1 ≤ u) :
    ((wave n D t).eval z)^2 * (16*u)^(powerK t w) ≤ 1 := by
  have a : 0 < (span4 t w : ℝ) := by unfold span4;positivity
  apply (mul_le_mul_of_nonneg_right (wave_part p v l g) (by positivity)).trans
  rw [←mul_pow]
  apply pow_le_one₀ (by positivity)
  have q : 16*(n:ℝ) ≤ ((gridM D w:ℝ))^2 * (span4 t w:ℝ) := by
    exact_mod_cast show 16*n ≤ gridM D w ^ 2 * span4 t w by
      rw [grid_sq g,mul_assoc];exact Nat.mul_le_mul_left _ b
  have h : 16 * (n:ℝ) * u ≤ (gridM D w:ℝ)^2 * z :=
    (mul_le_mul_of_nonneg_right q (by positivity)).trans (by
      rw [mul_assoc];gcongr)
  have k := (kernel_bounds (grid_pos p w) v l).2
  apply le_of_mul_le_mul_right _ (v.trans_le l)
  convert (mul_le_mul_of_nonneg_left h (sq_nonneg _)).trans k using 1 <;> ring

theorem select_scale (t : ℕ) (p : 1 ≤ z) :
    ∃ w ≤ t,(span4 t w:ℝ) ≤ z ∧ (z ≤ 4 * (span4 t w:ℝ) ∨ span4 t w=4^t) := by
  have h : ∃ w : ℕ,(span4 t w:ℝ) ≤ z := ⟨t,by simpa [span4] using p⟩
  have q : Nat.find h ≤ t := Nat.find_min' h (by simpa [span4] using p)
  refine ⟨_,q,Nat.find_spec h,?_⟩
  by_cases l : Nat.find h=0
  · right;rw [l];simp [span4]
  left
  have e := lt_of_not_ge (Nat.find_min h (Nat.sub_lt (Nat.pos_of_ne_zero l) (by decide : 0 < 1)))
  rw [span4,show t-(Nat.find h-1)=t-Nat.find h+1 by omega,pow_succ,Nat.cast_mul,Nat.cast_ofNat] at e
  rw [mul_comm];exact e.le

end
end EpsNets3D.Transversals.Rank
