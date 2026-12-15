module

public import EpsNetsAnalysis.Transversals.Proof17.LinearCells

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem cell_sum {M : ℝ} {F : ℕ → ℕ} (w : m ≤ 160)
    (h : ∀ {i : ℕ}, i < 160 → (∫ z in (i:ℝ)/80..((i:ℝ)+1)/80, z^n * roof z) = (F i:ℝ)/M) :
    (∫ z in (0:ℝ)..(m:ℝ)/80, z^n * roof z) =
      (((List.range m).map F).sum:ℝ)/M := by
  induction m with
  | zero => simp
  | succ m ih =>
    have y : Continuous (fun z => z^n * roof z) := (continuous_id'.fun_pow n).mul roof_ct
    have a : m < 160 := w
    rw [Nat.cast_succ,← intervalIntegral.integral_add_adjacent_intervals
      (y.intervalIntegrable 0 (m/80)) (y.intervalIntegrable _ _),ih (le_of_lt a),h a,
      List.range_succ,List.map_append,List.sum_append,List.map_singleton,List.sum_singleton,
      Nat.cast_add,add_div]

theorem first_exact : ((List.range 160).map firstBill).sum = 229690299311 := by decide +kernel

theorem second_exact : ((List.range 98).map secondBill).sum = 17674000596660 := by decide +kernel

theorem big_exact :
    (List.range 160).all (fun i => decide (98 ≤ i → (i+1)^3*level i ≤ 597520797489)) = true := by
  decide +kernel

theorem one_small :
    (∫ z in (0:ℝ)..2, z * roof z) ≤ 5984/1000 := by
  have t := cell_sum (m:=160) (by decide) cell_one
  rw [first_exact] at t
  norm_num at t
  linarith only [t]

theorem two_big :
    287/100 ≤ ∫ z in (0:ℝ)..(98/80:ℝ), z^2 * roof z := by
  have t := cell_sum (m:=98) (by decide) cell_two
  rw [second_exact] at t
  norm_num at t ⊢
  linarith only [t]

theorem large_node (p : 98 ≤ i) (v : i < 160) :
    2/3 * (((i:ℝ)+1)/80)^3 * high i ≤ 78/100 := by
  have b : 98 ≤ i → (i+1)^3 * level i ≤ 597520797489 :=
    of_decide_eq_true (List.all_eq_true.mp big_exact i (List.mem_range.mpr v))
  have u : ((i:ℝ)+1)^3 * (level i:ℝ) ≤ 597520797489 := by exact_mod_cast b p
  rw [high]
  linarith only [u]

end
end EpsNets3D.Transversals.Records.Large
