module

public import EpsNetsAnalysis.Transversals.Thin.Product

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

theorem exp_tilt (q : 0 ≤ s) : s - s^2 ≤ 1-exp (-s) := by
  have h := mul_le_mul_of_nonneg_right (add_one_le_exp s) (exp_pos (-s)).le
  rw [←exp_add,add_neg_cancel,exp_zero] at h
  apply le_of_mul_le_mul_left _ (by positivity : 0 < 1+s)
  linarith only [h,show 0 ≤ s^3 by positivity]

theorem tail (e : E ⊆ I) (l : 0 ≤ p) (u : p ≤ 1) (q : 0 ≤ s) (k : ℕ) :
    event I p (fun S => (E ∩ S).card < k) ≤
      exp (s*k-p*(s-s^2)*E.card) := by
  have y := exp_tilt q
  have m : p*exp (-s)+(1-p) ≤ exp (-(p*(s-s^2))) := by
    apply le_trans _ (add_one_le_exp _)
    linarith only [mul_le_mul_of_nonneg_left y l]
  have w : 0 ≤ p*exp (-s)+(1-p) := add_nonneg (by positivity) (sub_nonneg.mpr u)
  calc
    _ ≤ avg I p (fun S => exp (s*k)*exp (-s*(E ∩ S).card)) := by
      apply avg_mono l u
      intro S _
      rw [←exp_add]
      split
      next r =>
        exact one_le_exp_iff.mpr (by
          linarith only [mul_le_mul_of_nonneg_left (Nat.cast_le.mpr r.le) q])
      exact (exp_pos _).le
    _ = exp (s*k)*(p*exp (-s)+(1-p))^E.card := by rw [avg_mul,picked e]
    _ ≤ exp (s*k)*exp (-(p*(s-s^2)))^E.card :=
      mul_le_mul_of_nonneg_left (pow_le_pow_left₀ w m _) (exp_pos _).le
    _ = _ := by rw [←exp_nat_mul,←exp_add];congr 1;ring

def tol (n : ℕ) := (1:ℝ)/2^n
def chance (n : ℕ) := (1+tol n/16)/16
def rate (n : ℕ) := (tol n)^2/65536
def threshold (m n : ℕ) := 2^80*m*16^n

theorem tol_bounds (n : ℕ) : 0 < tol n ∧ tol n ≤ 1 :=
  ⟨by unfold tol;positivity, (div_le_one (by positivity : 0 < (2:ℝ)^n)).mpr
    (one_le_pow₀ (by norm_num))⟩

theorem chance_bounds (n : ℕ) : 0 < chance n ∧ chance n ≤ 1 := by
  unfold chance
  have t := tol_bounds n
  constructor <;> linarith [t.1,t.2]

theorem threshold_mul (m n : ℕ) : threshold m (n+1) = 16*threshold m n := by
  rw [threshold,threshold,pow_succ]
  ring

theorem threshold_pos (m0 : 0 < m) (n : ℕ) : 0 < threshold m n := by
  unfold threshold
  positivity

end
end EpsNets3D.Transversals.Thin
