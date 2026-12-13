module

public import EpsNetsAnalysis.DualBalls
public import EpsNetsAnalysis.Transversals.Hyperbolic.Exterior

@[expose] public section

namespace EpsNets3D.Transversals.Torus
noncomputable section
open scoped Classical
open Finset


open Nav Hyp
variable {m r k l : ℕ} {x y a b c d A B : ℝ}

def weight (k : ℕ) := 1/(r40R k)^2
def scaleX (a b : ℝ) := a / ((8/17)*(a+b-10))
def scaleY (a b : ℝ) := b / ((15/17)*(a+b-10))
def energy (a b : ℝ) := (scaleX a b)^2+(scaleY a b)^2

theorem step (k : ℕ) : weight (k+1) = 1600 * weight k := by
  unfold weight r40R
  rw [pow_succ]
  field_simp
  ring

theorem minimum (k : ℕ) : 676 ≤ weight k := by
  induction k with
  | zero => norm_num [weight,r40R]
  | succ k ih => rw [step];linarith

theorem separated (s : k < l) : 1600 * weight k ≤ weight l := by
  have h : Monotone weight := monotone_nat_of_le_succ (fun i => by
    rw [step];linarith [minimum i])
  rw [←step]
  exact h s

theorem energy_bound (u : 676 ≤ a) (v : 676 ≤ b)
    (e : a=b ∨ 1600*a ≤ b ∨ 1600*b ≤ a) : 127/100 < energy a b := by
  have h : 0 < a+b-10 := by linarith
  unfold energy scaleX scaleY
  field_simp
  rcases e with e|e|e
  · subst b
    nlinarith
  · nlinarith [mul_le_mul_of_nonneg_right e (show 0 ≤ b by linarith),
      mul_le_mul_of_nonneg_right e (show 0 ≤ a by linarith)]
  nlinarith [mul_le_mul_of_nonneg_right e (show 0 ≤ a by linarith),
    mul_le_mul_of_nonneg_right e (show 0 ≤ b by linarith)]

theorem energy_gt (k l : ℕ) : 127/100 < energy (weight k) (weight l) := by
  apply energy_bound (minimum k) (minimum l)
  rcases lt_trichotomy k l with e|e|e
  · exact Or.inr (Or.inl (separated e))
  · exact Or.inl (by rw [e])
  exact Or.inr (Or.inr (separated e))

def chord (x y : ℝ) := (circR x).1*(circR y).1 + (circR x).2*(circR y).2

theorem chord_near (u : 0 < x ∧ x ≤ 1/13) (v : 0 < y ∧ y ≤ 1/13) :
    49/50 ≤ chord x y := by
  have h := circR_chord_deficit x y
  have g : 2*(x-y)^2 / ((1+x^2)*(1+y^2)) ≤ 1/50 := by
    rw [div_le_iff₀ (by positivity)]
    nlinarith [sq_nonneg x,sq_nonneg y,sq_nonneg (x*y),
      mul_nonneg (by linarith : 0 ≤ 1/13-(x-y)) (by linarith : 0 ≤ 1/13+(x-y))]
  unfold chord
  linarith

end
end EpsNets3D.Transversals.Torus
