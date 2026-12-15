module

public import EpsNetsAnalysis.Transversals.Remaining.RecordSmooth
public import EpsNetsAnalysis.Transversals.Remaining.RecordMean

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open MeasureTheory

structure Envelope (μ : Measure ℝ) (q : ℝ) (U : ℕ → ℝ) : Prop where
  support : Supported μ
  tent : ∀ t n j, 5 ≤ t → 0 < j → j < n → 0 < denominator n j q →
    U t * denominator n j q ≤ avg μ (numerator t n j)
  dist : ∀ n j, 2*(n/2) = n → j < n/2 → 0 ≤ avg μ (ramp n j)
  deep : ∀ m j, 2*j+4 ≤ m → 0 ≤ avg μ (depth m j)

theorem total_le {ι : Type} (L : List ι) {u v : ι → ℝ} (e : ∀ i ∈ L, u i ≤ v i) :
    total L u ≤ total L v := by
  unfold total
  induction L with
  | nil => simp
  | cons i l ih =>
    simp only [List.map_cons,List.sum_cons]
    exact add_le_add (e i (by simp)) (ih (fun j h => e j (by simp [h])))

theorem total_nn {ι : Type} (L : List ι) {u : ι → ℝ} (e : ∀ i ∈ L, 0 ≤ u i) :
    0 ≤ total L u := by
  have z := total_le L (u:=fun _ => 0) e
  simpa [total] using z

theorem total_scaled (R : Row) (c : ℝ) :
    total R (fun i => (i.2:ℝ)*c) = sumWt R * c := by
  unfold total sumWt
  induction R with
  | nil => simp
  | cons i l ih =>
    simp only [List.map_cons,List.sum_cons,Nat.cast_add,add_mul,ih]

theorem ct_deficit (m r : ℕ) : Continuous (deficit m r) :=
  total_cts _ (fun j x => (cap m j:ℝ)-facet m j x) (fun j => continuous_const.sub (ct_facet m j))

theorem ct_depth (m r : ℕ) : Continuous (depth m r) := by
  have h := total_cts (List.range (r+1)) (fun j x =>
    (2:ℝ)/((j+1)*(j+2):ℕ)*deficit m j x) (fun j => continuous_const.mul (ct_deficit m j))
  exact (((ct_facet m r).sub continuous_const).add h).div_const _

theorem ct_weighted (t n : ℕ) (q : ℝ) (R : Row) : Continuous (weighted t n q R) :=
  (total_cts R (fun i x => (i.2:ℝ)*factor t n i.1 q x)
    (fun i => continuous_const.mul (ct_factor t n i.1 q))).div_const _

end
end EpsNets3D.Transversals.Records
