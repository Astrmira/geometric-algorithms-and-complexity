module

public import EpsNetsAnalysis.Transversals.Ordered.Cover
public import EpsNetsAnalysis.Transversals.LocalSample.Net

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


open LocalSample Real Shallow

variable {b h M : ℕ} {w : ℝ}

def overhead (s h : ℕ) : ℝ := 4*34^(s+1)*h

theorem overhead_one (s : ℕ) (a : 1 ≤ h) : 1 ≤ overhead s h := by
  unfold overhead
  exact one_le_mul_of_one_le_of_one_le
    (one_le_mul_of_one_le_of_one_le (by norm_num) (one_le_pow₀ (by norm_num))) (by exact_mod_cast a)

theorem price_le (s h : ℕ) (v : 1 ≤ b) :
    (price (s+1) (16*b):ℝ)*(h*b) ≤ overhead s h * (b:ℝ)^(s+2) := by
  unfold overhead price
  push_cast
  have v' : (1:ℝ) ≤ b := by exact_mod_cast v
  have e := pow_le_pow_left₀ (by positivity : 0 ≤ (2:ℝ)*(16*b+1))
    (show 2*(16*(b:ℝ)+1) ≤ 34*b by linarith) (s+1)
  rw [mul_pow 34] at e
  apply (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left e
    (by norm_num : (0:ℝ) ≤ 4)) (show 0 ≤ (h:ℝ)*b by positivity)).trans_eq
  rw [pow_succ (b:ℝ) (s+1)]
  ring

def rate (s h : ℕ) := cost 4 (4^(s+1)) (overhead s h) + 128*((s:ℝ)+2)

theorem rate_one (s : ℕ) (a : 1 ≤ h) : 1 ≤ rate s h := by
  have v := budget_one 4 (one_le_pow₀ (by norm_num : (1:ℝ) ≤ 4) (n:=s+1)) (overhead_one s a)
  unfold rate cost
  linarith [abs_nonneg (upper 4 (4^(s+1))),Nat.cast_nonneg (α:=ℝ) s]

theorem rate_le (s : ℕ) (a : 1 ≤ h) (v : 1 ≤ b) :
    cost 4 (4^(s+1)) (overhead s h * (b:ℝ)^(s+2)) ≤ rate s h*(1+log b) := by
  have t := overhead_one s a
  have y := log_nonneg (show (1:ℝ) ≤ b by exact_mod_cast v)
  have r := budget_one 4 (one_le_pow₀ (by norm_num : (1:ℝ) ≤ 4) (n:=s+1)) t
  have g : 0 < overhead s h := by linarith
  have j : 0 < scale 4 (4^(s+1)) := by unfold scale; positivity
  have e : 0 ≤ cost 4 (4^(s+1)) (overhead s h) := by
    unfold cost
    linarith [abs_nonneg (upper 4 (4^(s+1)))]
  unfold rate cost budget
  rw [←mul_assoc (scale ..),log_mul (by positivity) (by positivity),log_pow,Nat.cast_add,Nat.cast_ofNat]
  have q := mul_nonneg e y
  unfold cost budget at q
  linarith


end
end EpsNets3D.Transversals.Ordered
