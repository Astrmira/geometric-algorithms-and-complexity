module

public import EpsNetsAnalysis.Transversals.Proof17.Endcap

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

def ramp (n : ℕ) (z : ℝ) :=
  ∑ i ∈ range n, (high i - high (i+1)) * gate (i+1) (80*z)

def roof (z : ℝ) := ramp 160 z + high 160 * (2 / max 2 z)^8

theorem high_le (a : i < 160) : high (i+1) ≤ high i := by
  have h : (List.range 160).all (fun i => decide (level (i+1) ≤ level i)) = true := by
    decide +kernel
  have v : level (i+1) ≤ level i :=
    of_decide_eq_true (List.all_eq_true.mp h i (List.mem_range.mpr a))
  exact div_le_div_of_nonneg_right (by exact_mod_cast v) (by norm_num)

theorem roof_ct : Continuous roof := by
  have c : Continuous (ramp 160) :=
    continuous_finsetSum _ fun _ _ => by unfold gate;fun_prop
  have k : Continuous (fun z : ℝ => 2 / max 2 z) :=
    Continuous.div (f:=fun _ : ℝ => (2:ℝ)) (g:=fun z : ℝ => max 2 z) continuous_const (by fun_prop)
      fun x => (show 0 < max (2:ℝ) x from zero_lt_two.trans_le (le_max_left _ _)).ne'
  exact c.add ((k.pow 8).const_mul (high 160))

theorem roof_nn (z : ℝ) : 0 ≤ roof z := by
  rw [roof,high_end]
  refine add_nonneg (sum_nonneg fun i h => mul_nonneg (sub_nonneg.mpr (high_le (mem_range.mp h)))
    (le_min zero_le_one (le_max_left _ _))) ?_
  positivity

theorem roof_down : Antitone roof := by
  intro u v h
  rw [roof,roof,high_end]
  refine add_le_add (sum_le_sum fun i a => mul_le_mul_of_nonneg_left ?_
    (sub_nonneg.mpr (high_le (mem_range.mp a)))) ?_
  · exact min_le_min le_rfl (max_le_max le_rfl (by linarith))
  refine mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (by positivity) ?_ 8) (by norm_num)
  exact div_le_div_of_nonneg_left (by norm_num) (by positivity) (max_le_max le_rfl h)

theorem ramp_zero (a : (n:ℝ) ≤ 80*z) : ramp n z = 0 := by
  apply sum_eq_zero
  intro j u
  have p : ((j+1:ℕ):ℝ) ≤ n := by exact_mod_cast mem_range.mp u
  rw [gate,max_eq_left (sub_nonpos.mpr (p.trans a)),min_eq_right zero_le_one,mul_zero]

theorem ramp_step (a : (i:ℝ) ≤ 80*z) (b : 80*z ≤ (i:ℝ)+1) (h : i < n) :
    ramp n z = link i z - high n := by
  induction n, h using Nat.le_induction with
  | base =>
    rw [ramp,sum_range_succ,← ramp,ramp_zero a,gate,Nat.cast_succ,max_eq_right (by linarith),
      min_eq_right (by linarith),link]
    ring
  | succ n h e =>
    have w : (i:ℝ)+1 ≤ n := by exact_mod_cast h
    rw [ramp,sum_range_succ,← ramp,e,gate,Nat.cast_succ,max_eq_right (by linarith),
      min_eq_left (by linarith)]
    ring

end
end EpsNets3D.Transversals.Records.Large
