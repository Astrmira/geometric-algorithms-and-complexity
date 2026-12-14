module

public import Mathlib.MeasureTheory.Function.Floor
public import EpsNetsAnalysis.Transversals.Remaining.GridDepth

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob MeasureTheory
open scoped Classical
noncomputable section

variable {d h : ℕ} {X : Type} [TopologicalSpace X] [CompactSpace X]
  [MeasurableSpace X] [OpensMeasurableSpace X] {x : X → Point d}
  {f : X → Cube d h} {r : ℝ} (μ : Measure X) [IsProbabilityMeasure μ]

def clip (h n : ℕ) : Fin (2^h) :=
  ⟨min n (2^h-1),lt_of_le_of_lt (min_le_right ..) (Nat.sub_lt (by positivity) (by decide))⟩
def cell (h : ℕ) (p : Point d) : Cube d h := fun i => clip h ⌊p i⌋₊
def dilate (h : ℕ) (p : Point d) : Point d := fun i => 2^h*p i

theorem cell_contains (h : ℕ) {p : Point d} (b : ∀ i, 0 ≤ p i ∧ p i ≤ 2^h) :
    Inside (cell h p) p := by
  intro i
  change ((min ⌊p i⌋₊ (2^h-1):ℕ):ℝ) ≤ p i ∧ p i ≤ ((min ⌊p i⌋₊ (2^h-1):ℕ):ℝ)+1
  refine ⟨(Nat.cast_le.mpr (min_le_left ..)).trans (Nat.floor_le (b i).1),?_⟩
  rcases le_total ⌊p i⌋₊ (2^h-1) with a|a
  · rw [min_eq_left a]; exact (Nat.lt_floor_add_one _).le
  · rw [min_eq_right a,← Nat.cast_add_one,Nat.sub_add_cancel
      (show 1 ≤ 2^h by exact Nat.one_le_pow h 2 (by decide)),Nat.cast_pow,Nat.cast_ofNat]
    exact (b i).2

omit [CompactSpace X] in
theorem cell_partition (h : ℕ) (p : Continuous x) : Partitioned (cell h ∘ x) := by
  intro w
  have eq : (cell h ∘ x) ⁻¹' {w} =
      ⋂ i, {a | clip h ⌊x a i⌋₊ = w i} := by ext a; simp [cell,funext_iff]
  rw [eq]
  apply MeasurableSet.iInter
  intro i
  exact (((measurable_of_countable (clip h)).comp
    ((continuous_apply i).comp p).measurable.nat_floor) (measurableSet_singleton (w i)))

omit [CompactSpace X] [MeasurableSpace X] [OpensMeasurableSpace X] in
theorem dilate_continuous (h : ℕ) (p : Continuous x) : Continuous (dilate h ∘ x) :=
  continuous_pi fun i => continuous_const.mul ((continuous_apply i).comp p)

theorem dilate_sq (h : ℕ) (p c : Point d) :
    sqdist (dilate h p) (dilate h c) = (2^h:ℝ)^2*sqdist p c := by
  rw [sqdist,sqdist,mul_sum]
  apply sum_congr rfl
  intro i _
  simp only [dilate,← mul_sub,mul_pow]

omit [TopologicalSpace X] [CompactSpace X] [OpensMeasurableSpace X] [IsProbabilityMeasure μ] in
theorem undo_scale (h : ℕ) {U : Finset X} (z : AllBalls μ (dilate h ∘ x) r U) :
    AllBalls μ x r U := by
  intro c ρ
  have a := z (dilate h c) ((2^h:ℝ)^2*ρ)
  have l : 0 < ((2^h:ℝ)^2) := by positivity
  simpa only [Function.comp_apply,dilate_sq,mul_lt_mul_iff_right₀ l,mul_le_mul_iff_right₀ l] using a

theorem unit_cube_net (D : 1 ≤ d) (hr : 1 ≤ r) (p : Continuous x)
    (unit : ∀ a i, 0 ≤ x a i ∧ x a i ≤ 1) :
    ∃ U : Finset X, (U.card:ℝ) ≤ universal d*(r*(1+entropy
      (profile μ (cell_partition (heightFor d r)
        (dilate_continuous (heightFor d r) p))).mass)) ∧ AllBalls μ x r U := by
  let j := heightFor d r
  have inside (a : X) : Inside (cell j (dilate j (x a))) (dilate j (x a)) := by
    apply cell_contains
    intro i
    exact ⟨mul_nonneg (by positivity) (unit a i).1,
      mul_le_of_le_one_right (by positivity) (unit a i).2⟩
  obtain ⟨U,z,u⟩ := entropy_measure μ D (at_scale D hr) (dilate_continuous j p)
    (cell_partition j (dilate_continuous j p)) inside
  exact ⟨U,z,undo_scale μ j u⟩

end
end EpsNets3D.Transversals.GridEntropy
