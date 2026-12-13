module

public import EpsNetsAnalysis.Transversals.Thin.Tail

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

theorem margin (n : ℕ) :
    let s := tol n/32
    s/16 + rate n ≤ chance n*(s-s^2) := by
  have a := (tol_bounds n).1
  have b := mul_le_mul_of_nonneg_left (tol_bounds n).2 (sq_nonneg (tol n))
  dsimp only [rate,chance]
  linarith only [b,sq_nonneg (tol n)]

theorem tail_step (e : E ⊆ I) (r : threshold m (n+1) ≤ E.card) :
    event I (chance n) (fun S => (E ∩ S).card < threshold m n) ≤
      exp (-(rate n*E.card)) := by
  let s := tol n/32
  have sp : 0 ≤ s := by unfold s; linarith [(tol_bounds n).1]
  have a := chance_bounds n
  apply (tail e a.1.le a.2 sp (threshold m n)).trans
  apply exp_le_exp.mpr
  rw [threshold_mul] at r
  have c : (16:ℝ)*threshold m n ≤ E.card := by exact_mod_cast r
  have b : s/16 + rate n ≤ chance n*(s-s^2) := margin n
  linarith only [mul_le_mul_of_nonneg_right b (Nat.cast_nonneg (α:=ℝ) E.card),
    mul_le_mul_of_nonneg_left c sp]

theorem rate_mul (n : ℕ) (k : ℝ) : rate n*k = k/(65536*4^n) := by
  rw [rate,tol,div_pow,←pow_mul,Nat.mul_comm n 2,pow_mul]
  norm_num
  ring

theorem many (u : 0 < m) (r : threshold m (n+1) ≤ k) :
    10000*(m+√(k:ℝ)+(n:ℝ)+1) ≤ rate n*k := by
  have a : (1:ℝ) ≤ m := by exact_mod_cast u
  have b : (1:ℝ) ≤ 4^n := one_le_pow₀ (by norm_num)
  have y : (n:ℝ)+1 ≤ 4^n := by
    exact_mod_cast (Nat.le_trans (Nat.lt_two_pow_self (n:=n))
      (Nat.pow_le_pow_left (by decide : 2 ≤ 4) n))
  rw [threshold, pow_succ 16 n] at r
  have c : (2:ℝ)^80*m*(16^n*16) ≤ k := by exact_mod_cast r
  rw [show (16:ℝ)^n = (4^n)^2 by rw [←pow_mul,Nat.mul_comm n 2,pow_mul];norm_num] at c
  have x := mul_le_mul_of_nonneg_left a (sq_nonneg ((4:ℝ)^n))
  have e : 10000000000*(4:ℝ)^n ≤ √(k:ℝ) := by
    have s := sq_sqrt (Nat.cast_nonneg (α:=ℝ) k)
    nlinarith only [c,x,s,show 0 ≤ (4:ℝ)^n by positivity,sqrt_nonneg (k:ℝ)]
  rw [rate_mul,le_div_iff₀ (by positivity)]
  have j := mul_le_mul_of_nonneg_left b
    (show 0 ≤ (m:ℝ)*4^n by positivity)
  linarith only [mul_le_mul_of_nonneg_right e (sqrt_nonneg (k:ℝ)),
    sq_sqrt (Nat.cast_nonneg (α:=ℝ) k),mul_le_mul_of_nonneg_right y (by positivity : 0 ≤ (4:ℝ)^n),
    c,x,j,sq_nonneg ((4:ℝ)^n)]

end
end EpsNets3D.Transversals.Thin
