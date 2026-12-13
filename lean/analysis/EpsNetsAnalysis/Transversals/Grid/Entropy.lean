module

public import EpsNetsAnalysis.Transversals.Grid.Left
public import Mathlib.Analysis.Complex.ExponentialBounds

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

theorem entropy {a b : ℝ} (p : 0 < a) (t : 0 < b) (u : b ≤ a) :
    (a+b)*(lg (a+b)+1) ≤ a*(lg a+3) + b*(lg b+1) := by
  have l := Real.log_pos (show (1:ℝ)<2 by norm_num)
  have f (x : ℝ) (e : 0 < x) :
      x*(Real.log (a+b) - Real.log 2 - Real.log x) ≤ (a+b)/2-x := by
    have r := Real.log_le_sub_one_of_pos (show 0 < (a+b)/2/x by positivity)
    rw [Real.log_div (by positivity) e.ne', Real.log_div (by positivity) (by norm_num)] at r
    have g := mul_le_mul_of_nonneg_right r e.le
    rw [sub_mul _ 1,div_mul_cancel₀ _ e.ne'] at g
    linarith
  unfold lg
  apply le_of_mul_le_mul_right _ l
  simp only [add_mul,mul_assoc,div_mul_cancel₀ _ l.ne']
  linarith only [f a p,f b t,mul_le_mul_of_nonneg_right u l.le]

theorem left_size {d q : ℕ} (bound : 2*q ≤ 2^d) :
    (2*q:ℝ) * (lg (2*q)+1) ≤ 4*(left d q).card := by
  induction d generalizing q with
  | zero =>
    rw [pow_zero] at bound
    have : q = 0 := by omega
    simp [this]
  | succ d ih =>
    rcases bound.eq_or_lt with g|g
    · rw [all_left g]
      have e : 2*(q:ℝ) = 2^(d+1) := by exact_mod_cast g
      have c : 4*((labels (d+1)).card:ℝ) = ((d+1:ℕ)+3:ℝ)*2^(d+1) := by
        exact_mod_cast labels_card (show 1 ≤ d+1 by omega)
      rw [e,lg_pow,c,mul_comm]
      exact mul_le_mul_of_nonneg_right (by linarith) (by positivity)
    by_cases u : 2*q ≤ 2^d
    · exact (ih u).trans (mul_le_mul_of_nonneg_left
        (Nat.cast_le.mpr (card_le_card (filter_subset_filter _ mono_labels))) (by norm_num))
    have p : 1 ≤ d := by
      by_contra! e
      simp [show d = 0 by omega] at g u
      omega
    have two : 2^d = 2*(2^(d-1)) := by conv_lhs => rw [show d = d-1+1 by omega,pow_succ']
    let s := q-2^(d-1)
    have size : 2*q = 2^d+2*s := by unfold s;omega
    rw [pow_succ] at g
    have us : 2*s < 2^d := by omega
    have v : 0 < s := by omega
    have e : 2*(q:ℝ) = 2^d+2*s := by exact_mod_cast size
    rw [e]
    have cap : (2:ℝ)*s ≤ 2^d := by exact_mod_cast us.le
    have lower : ((labels d).card:ℝ) + (left d s).card ≤ (left (d+1) q).card := by
      exact_mod_cast join us size
    have c : 4*((labels d).card:ℝ) = ((d:ℝ)+3)*2^d := by exact_mod_cast labels_card p
    apply (entropy (by positivity) (by positivity) cap).trans
    rw [lg_pow]
    linarith only [ih us.le,c,lower]

end
end EpsNets3D.Transversals.Grid
