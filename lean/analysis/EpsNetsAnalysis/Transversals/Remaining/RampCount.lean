module

public import EpsNetsAnalysis.Transversals.Remaining.RampBernstein

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

open IntervalCheck
variable {μ : Measure ℝ} [IsProbabilityMeasure μ]

theorem Supported.sum {α : Type} (h : Supported μ) (s : Finset α) (g : α → ℝ → ℝ)
    (c : ∀ i, Continuous (g i)) :
    avg μ (fun x => ∑ i ∈ s, g i x) = ∑ i ∈ s, avg μ (g i) := by
  induction s using Finset.induction_on with
  | empty => simp [avg]
  | @insert a s d ih =>
    simp only [sum_insert d]
    rw [h.add (g:=fun x => ∑ i ∈ s, g i x) (c a)
      (continuous_finsetSum _ fun i _ => c i),ih]

def twice (d : ℕ) (f : ℝ → ℝ) (x : ℝ) := smooth d f x + smooth d f (1-x)

theorem twice_ct (d : ℕ) (f : ℝ → ℝ) : Continuous (twice d f) :=
  (smooth_ct d f).add ((smooth_ct d f).comp (continuous_const.sub continuous_id))

theorem Supported.twice_sum (s : Supported μ) (d : ℕ) (f : ℝ → ℝ) :
    ((d+3).choose 3:ℝ) * avg μ (twice d f) =
      ∑ i ∈ range (d+1), f ((i:ℝ)/d) * avg μ (facet (d+3) i) := by
  let W := fun i : ℕ => f ((i:ℝ)/d)
  have a : (fun x => ((d+3).choose 3:ℝ) * twice d f x) =
      fun x => ∑ i ∈ range (d+1), W i * facet (d+3) i x := by
    funext x
    rw [twice,smooth,smooth,← sum_add_distrib,mul_sum]
    refine sum_congr rfl fun i _ => ?_
    rw [facet,Nat.add_sub_cancel]
    unfold W;ring
  rw [← avg_scale,a,s.sum _ (fun i x => W i * facet (d+3) i x)
    (fun i => continuous_const.mul (ct_facet ..))]
  exact sum_congr rfl fun i _ => avg_scale ..

def ShallowLaw (μ : Measure ℝ) :=
  ∀ m j, 2*j+4 ≤ m → 0 ≤ avg μ (deficit m j)

theorem Supported.smooth_bound (s : Supported μ) (sh : ShallowLaw μ) (a : Antitone f)
    (z : ∀ x, 1/2 ≤ x → f x = 0) {d : ℕ} (p : 0 < d) :
    avg μ (twice d f) ≤ bench (smooth d f) := by
  have e := abel_scaled p a z
    (fun i => ((cap (d+3) i:ℝ) - avg μ (facet (d+3) i))) (fun i r =>
      (sh _ _ r).trans_eq (s.prefix _ _))
  simp only [mul_sub,sum_sub_distrib] at e
  rw [← bench_smooth,← s.twice_sum] at e
  exact le_of_mul_le_mul_left (sub_nonneg.mp e)
    (Nat.cast_pos.mpr (Nat.choose_pos (by omega)))

end
end EpsNets3D.Transversals.Records
