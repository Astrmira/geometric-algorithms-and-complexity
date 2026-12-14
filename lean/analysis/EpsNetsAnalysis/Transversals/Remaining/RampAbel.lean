module

public import EpsNetsAnalysis.Transversals.Remaining.RampValue

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

variable {μ : Measure ℝ} [IsProbabilityMeasure μ]
omit [IsProbabilityMeasure μ] in
theorem abel_partial (w a : ℕ → ℝ) (m : Antitone w)
    (n : ℕ) (p : ∀ j < n, 0 ≤ ∑ i ∈ range (j+1), a i) :
    w n * (∑ i ∈ range n, a i) ≤ ∑ i ∈ range n, w i * a i := by
  induction n with
  | zero => simp
  | succ n ih =>
    have h := ih (fun j l => p j (by omega))
    have e := mul_le_mul_of_nonneg_right (m (Nat.le_succ n)) (p n (by omega))
    refine e.trans ?_
    rw [sum_range_succ,sum_range_succ,mul_add]
    exact add_le_add_left h _

omit [IsProbabilityMeasure μ] in
theorem abel_scaled {d : ℕ} (hd : 0 < d) (c : Antitone f)
    (z : ∀ x, 1/2 ≤ x → f x = 0)
    (a : ℕ → ℝ) (p : ∀ j, 2*j+4 ≤ d+3 → 0 ≤ ∑ i ∈ range (j+1), a i) :
    0 ≤ ∑ i ∈ range (d+1), f ((i:ℝ)/d) * a i := by
  let w := fun i : ℕ => f ((i:ℝ)/d)
  have h : Antitone w := fun i j l => c
    (div_le_div_of_nonneg_right (by exact_mod_cast l) (Nat.cast_nonneg _))
  let k := (d+1)/2
  have l (i : ℕ) (b : k ≤ i) : w i = 0 := by
    apply z
    rw [le_div_iff₀ (by positivity)]
    have v : (d:ℝ) ≤ 2*(i:ℝ) := by exact_mod_cast (show d ≤ 2*i by omega)
    linarith
  have u := abel_partial w a h k (fun j v => p j (by omega))
  rw [l k le_rfl,zero_mul] at u
  refine u.trans_eq (sum_subset (range_mono (by omega : k ≤ d+1)) ?_)
  intro i _ e
  rw [l i (le_of_not_gt (mt mem_range.mpr e)),zero_mul]

omit [IsProbabilityMeasure μ] in
theorem total_range (a : ℕ → ℝ) (n : ℕ) : total (List.range n) a = ∑ i ∈ range n, a i := by
  induction n with
  | zero => simp [total]
  | succ n h =>
    unfold total at *
    rw [List.range_succ,List.map_append,List.sum_append,h,sum_range_succ]
    simp

theorem Supported.prefix (s : Supported μ) (m r : ℕ) :
    avg μ (deficit m r) =
      ∑ i ∈ range (r+1), ((cap m i:ℝ) - avg μ (facet m i)) := by
  unfold deficit
  rw [s.total _ (fun i x => (cap m i:ℝ)-facet m i x)
    (fun i => continuous_const.sub (ct_facet m i)),total_range]
  exact sum_congr rfl fun i _ => by rw [s.sub continuous_const (ct_facet m i),avg_const]

end
end EpsNets3D.Transversals.Records
