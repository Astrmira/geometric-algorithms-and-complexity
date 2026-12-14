module

public import EpsNetsAnalysis.Transversals.Lines.Labels
public import Mathlib.MeasureTheory.Measure.Real

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

abbrev Outcome (N : ℕ) := Fin N → Bool

def ones (w : Outcome N) := #{i | w i = true}

def weight (p : ℝ) (b : Bool) := if b then p else 1-p

def bin (p : ℝ) (w : Outcome N) := ∏ i, weight p (w i)

theorem weight_pos (a : 0 ≤ p) (b : p ≤ 1) (i : Bool) : 0 ≤ weight p i := by
  unfold weight; split <;> linarith

theorem bin_pos (a : 0 ≤ p) (b : p ≤ 1) (w : Outcome N) : 0 ≤ bin p w :=
  prod_nonneg (fun _ _ => weight_pos a b _)

def tilt (p : ℝ) (i : Bool) := weight p i * exp (if i then -1 else 0)

theorem tilt_id (w : Outcome N) (p : ℝ) :
    bin p w * exp (-(ones w : ℝ)) = ∏ i, tilt p (w i) := by
  have e : -(ones w : ℝ) = ∑ i, if w i then (-1:ℝ) else 0 := by
    rw [←sum_filter,sum_const,nsmul_eq_mul]
    simp [ones]
  unfold tilt bin
  rw [e,exp_sum,prod_mul_distrib]

theorem one_step (a : 0 ≤ p) :
    ∑ i : Bool, tilt p i ≤ exp (-p/2) := by
  have u : exp (-1) ≤ 1/2 := by
    rw [exp_neg,inv_eq_one_div]
    exact one_div_le_one_div_of_le (by norm_num) (by linarith [add_one_le_exp 1])
  simp only [Fintype.sum_bool,tilt,weight,↓reduceIte,Bool.false_eq_true,exp_zero,mul_one]
  linarith [mul_le_mul_of_nonneg_left u a,add_one_le_exp (-p/2)]

theorem moment (N : ℕ) (a : 0 ≤ p) (b : p ≤ 1) :
    ∑ w : Outcome N, bin p w * exp (-(ones w : ℝ)) ≤ exp (N*(-p/2)) := by
  simp_rw [tilt_id]
  rw [← Fintype.prod_sum (fun _ : Fin N => tilt p),prod_const,card_univ,
    Fintype.card_fin,exp_nat_mul]
  exact pow_le_pow_left₀ (sum_nonneg fun i _ => mul_nonneg (weight_pos a b _)
    (exp_pos _).le) (one_step a) _

def loss (N z : ℕ) : ℝ := N / (256*2^z : ℝ)
def bad (N z : ℕ) := univ.filter (fun w : Outcome N => 256*2^z * ones w < N)

theorem rare (N z : ℕ) (a : 1/(64*2^z:ℝ) ≤ p) (b : p ≤ 1) :
    ∑ w ∈ bad N z, bin p w ≤ exp (-loss N z) := by
  have u : 0 ≤ p := le_trans (by positivity) a
  have e : 2 * loss N z ≤ (N:ℝ)*(p/2) := by
    unfold loss
    have v := mul_le_mul_of_nonneg_left a (Nat.cast_nonneg (α:=ℝ) N)
    convert (div_le_div_of_nonneg_right v (by norm_num : (0:ℝ)≤2)) using 1 <;> ring
  have m := moment N u b
  apply le_of_mul_le_mul_right _ (exp_pos (-loss N z))
  rw [sum_mul,←exp_add]
  refine le_trans ?_ (le_trans m (exp_le_exp.mpr (by linarith)))
  have r : ∀ w ∈ bad N z, bin p w * exp (-loss N z) ≤
      bin p w * exp (-(ones w:ℝ)) := by
    intro w h
    have v : (ones w : ℝ) * (256*2^z) ≤ N := by
      rw [mul_comm]
      exact_mod_cast (mem_filter.mp h).2.le
    exact mul_le_mul_of_nonneg_left (exp_le_exp.mpr
      (neg_le_neg ((le_div_iff₀ (by positivity)).mpr v))) (bin_pos u b _)
  exact (sum_le_sum r).trans (sum_le_sum_of_subset_of_nonneg (subset_univ _)
    fun _ _ _ => mul_nonneg (bin_pos u b _) (exp_pos _).le)

end
end EpsNets3D.Transversals.DigitalLaw
