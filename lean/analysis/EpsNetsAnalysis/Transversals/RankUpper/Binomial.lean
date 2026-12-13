module

public import EpsNetsAnalysis.Transversals.RankUpper.Factor
public import EpsNetsAnalysis.Transversals.Nodes.Factor

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

theorem choose_mono (q : (d:ℝ) ≤ x) (e : x ≤ y) :
    (choosePoly d).eval x ≤ (choosePoly d).eval y := by
  simp only [choosePoly,eval_mul,eval_C,descPochhammer_eval_eq_prod_range]
  exact mul_le_mul_of_nonneg_left
    (Finset.prod_le_prod₀ (fun i h => sub_nonneg.mpr ((Nat.cast_le.mpr (mem_range.mp h).le).trans q))
      (fun _ _ => sub_le_sub_right e _)) (by positivity)

theorem choose_simple (q : (d:ℝ) ≤ x) :
    (choosePoly d).eval x ≤ x^d/d.factorial := by
  rw [choosePoly,eval_mul,eval_C,descPochhammer_eval_eq_prod_range,div_eq_inv_mul]
  apply mul_le_mul_of_nonneg_left _ (by positivity)
  apply (Finset.prod_le_prod₀ (g:=fun _ => x)
    (fun i h => sub_nonneg.mpr ((Nat.cast_le.mpr (mem_range.mp h).le).trans q))
    (fun i _ => sub_le_self _ (Nat.cast_nonneg i))).trans_eq
  rw [prod_const,card_range]

theorem ratio_mono (q : d ≤ m) (e : (m:ℝ) ≤ x) :
    x^d/d.factorial ≤ x^m/m.factorial := by
  induction m,q using Nat.le_induction with
  | base => exact le_rfl
  | succ m h ih =>
    rw [Nat.cast_succ] at e
    apply (ih (by linarith)).trans
    rw [Nat.factorial_succ,Nat.cast_mul,Nat.cast_succ,pow_succ]
    have h : 0 ≤ x := by linarith
    field_simp
    gcongr

theorem choose_major (q : (d:ℝ) ≤ x) (e : d ≤ m) (r : 1 ≤ u) (h : x ≤ m*u) :
    (choosePoly d).eval x ≤ (3*u)^m := by
  have a : (m:ℝ) ≤ m*u := le_mul_of_one_le_right (by positivity) r
  apply (choose_mono q h).trans
  apply (choose_simple (Nat.cast_le.mpr e |>.trans a)).trans
  apply (ratio_mono e a).trans
  rw [mul_pow,mul_pow,mul_div_right_comm]
  exact mul_le_mul_of_nonneg_right (m_pow m) (pow_nonneg (by linarith) _)

theorem choose_flip (j m : ℕ) :
    (choosePoly j).eval ((j:ℝ)+m) = (choosePoly m).eval ((j:ℝ)+m) := by
  rw [←Nat.cast_add,choose_eval,choose_eval,ways,ways,Nat.choose_symm_add]

theorem choose_pair (p : 1 ≤ u) (l : 1 ≤ (a:ℝ)) (r : (j:ℝ) ≤ a * (4:ℝ)^w)
    (e : 0 ≤ z) (b : z ≤ 4*a*u) (v : z ≤ 4*a ∨ (j:ℝ) ≤ a) :
    (choosePoly j).eval ((j:ℝ)+z) ≤ (16*u*4^w)^(4*a) := by
  have t : (1:ℝ) ≤ 4^w := one_le_pow₀ (by norm_num)
  have q : 1 ≤ 2*u*4^w := by nlinarith
  have g : 3*(2*u*4^w) ≤ 16*u*4^w := by nlinarith
  have i : 0 ≤ 2*u*4^w := by linarith
  apply le_trans _ (pow_le_pow_left₀ (by positivity : 0 ≤ 3*(2*u*4^w)) g _)
  rcases v with y|y
  · apply (choose_mono (le_add_of_nonneg_right e) (show (j:ℝ)+z ≤ j+((4*a:ℕ):ℝ) by
      push_cast;linarith)).trans
    rw [choose_flip]
    apply choose_major (le_add_of_nonneg_left (by positivity)) le_rfl q
    push_cast
    have f : (1:ℝ) ≤ u*4^w := one_le_mul_of_one_le_of_one_le p t
    have h := mul_le_mul_of_nonneg_left (show (4:ℝ)^w ≤ u*4^w by nlinarith)
      (show 0 ≤ (a:ℝ) by positivity)
    nlinarith
  apply choose_major (le_add_of_nonneg_right e) (by
    have n : j ≤ a := by exact_mod_cast y
    omega) q
  push_cast
  have h := mul_le_mul_of_nonneg_left (show u ≤ u*4^w by nlinarith)
    (show 0 ≤ (a:ℝ) by positivity)
  nlinarith

end
end EpsNets3D.Transversals.Rank
