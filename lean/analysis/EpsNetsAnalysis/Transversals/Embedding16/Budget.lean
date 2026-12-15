module

public import EpsNetsAnalysis.Transversals.Tower.Ledger

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


def budget (H : ℝ) (n : ℕ) (x : ℝ) := |x| ≤ H^n

def small (H : ℝ) (n : ℕ) (x : A → ℝ) := ∀ i,budget H n (x i)

def dot [Fintype A] (x y : A → ℝ) := ∑ i,x i*y i

def margin [Fintype A] (x y : A → ℝ) := 2*dot x y-dot x x

variable {x y z : ℝ}

theorem budget.mono (h : budget H m x) (a : 1 ≤ H) (l : m ≤ n) : budget H n x :=
  le_trans h (pow_le_pow_right₀ a l)

theorem budget.le (h : budget H n x) : x ≤ H^n := (le_abs_self _).trans h

theorem budget.ge (h : budget H n x) : -(H^n) ≤ x := (abs_le.mp h).1

theorem budget.mul (h : budget H m x) (g : budget H n y) :
    budget H (m+n) (x*y) := by
  rw [budget,abs_mul,pow_add]
  exact mul_le_mul h g (abs_nonneg _) ((abs_nonneg _).trans h)

theorem budget.pow (h : budget H m x) (l : ℕ) : budget H (m*l) (x^l) := by
  rw [budget,abs_pow,pow_mul]
  exact pow_le_pow_left₀ (abs_nonneg _) h _

theorem budget.neg (h : budget H m x) : budget H m (-x) := by simpa [budget] using h

theorem budget.div (h : budget H m x) (g : 1 ≤ y) : budget H m (x/y) := by
  rw [budget,abs_div,abs_of_pos (zero_lt_one.trans_le g)]
  exact (div_le_self (abs_nonneg _) g).trans h

theorem budget.add (h : budget H m x) (g : budget H n y) (a : 2 ≤ H) :
    budget H (max m n+1) (x+y) := by
  have l : 1 ≤ H := by linarith
  have t : 0 ≤ H := by linarith
  apply (abs_add_le ..).trans
  refine le_trans (add_le_add (h.mono l (le_max_left m n)) (g.mono l (le_max_right m n))) ?_
  rw [pow_succ,←mul_two]
  exact mul_le_mul_of_nonneg_left a (by positivity)

theorem budget.sub (h : budget H m x) (g : budget H n y) (a : 2 ≤ H) :
    budget H (max m n+1) (x-y) := by
  rw [sub_eq_add_neg]
  exact h.add g.neg a

theorem zero_budget (a : 0 ≤ H) (m : ℕ) : budget H m 0 := by
  rw [budget,abs_zero];positivity

theorem unit_budget (H : ℝ) : budget H 0 1 := by simp [budget]

theorem one_budget (h : |x| ≤ H) : budget H 1 x := by simpa [budget] using h

theorem power_budget (a : 0 ≤ H) (m : ℕ) : budget H m (H^m) :=
  (abs_of_nonneg (pow_nonneg a m)).le

theorem two_budget (h : 2 ≤ H) : budget H 1 2 := one_budget (by simpa using h)

theorem budget.sum [Fintype A] {f : A → ℝ} (h : ∀ i,budget H m (f i))
    (l : (Fintype.card A:ℝ) ≤ H) : budget H (m+1) (∑ i,f i) := by
  apply (abs_sum_le_sum_abs ..).trans
  apply (sum_le_sum (s:=univ) (fun i _ => (h i : |f i| ≤ H^m))).trans
  rw [sum_const,card_univ,nsmul_eq_mul,pow_succ,mul_comm (H^m)]
  exact mul_le_mul_of_nonneg_right l (pow_nonneg ((Nat.cast_nonneg _).trans l) _)

theorem small.dot [Fintype A] {u v : A → ℝ} (a : small H m u) (b : small H n v)
    (l : (Fintype.card A:ℝ) ≤ H) : budget H (m+n+1) (Embedding16.dot u v) :=
  budget.sum (fun i => (a i).mul (b i)) l

theorem dominate (a : 2 ≤ H) (e : m < n) (g : budget H m x) :
    1 ≤ H^n+x := by
  have h : 1 ≤ H := by linarith
  have b := pow_le_pow_right₀ h e
  rw [pow_succ] at b
  linarith only [b,g.ge,one_le_pow₀ h (n:=m),
    mul_le_mul_of_nonneg_left a (zero_le_one.trans (one_le_pow₀ h (n:=m)))]

end
end EpsNets3D.Transversals.Embedding16
