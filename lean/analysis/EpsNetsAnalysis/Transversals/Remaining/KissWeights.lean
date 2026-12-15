module

public import EpsNetsAnalysis.Transversals.Progress.Cube

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset
open scoped Classical
noncomputable section

variable {E : Type*} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
variable {ι : Type*} {s : Finset ι} {v : ι → E}

/-- 单位向量的两两内积至多为二分之一。 -/
structure Code (s : Finset ι) (v : ι → E) : Prop where
  unit : ∀ i ∈ s, inner ℝ (v i) (v i) = 1
  apart : ∀ i ∈ s, ∀ j ∈ s, i ≠ j → inner ℝ (v i) (v j) ≤ 1/2

theorem Code.mono (c : Code s v) {a : Finset ι} (h : a ⊆ s) : Code a v :=
  ⟨fun i j => c.unit i (h j),fun i j k l => c.apart i (h j) k (h l)⟩

theorem Code.quad (c : Code s v) (w : ι → ℝ) (p : ∀ i ∈ s, 0 ≤ w i) :
    2*inner ℝ (∑ i ∈ s, w i • v i) (∑ i ∈ s, w i • v i) ≤
      (∑ i ∈ s, w i)^2 + ∑ i ∈ s, w i^2 := by
  have row (i : ι) (hi : i ∈ s) :
      2*inner ℝ (w i • v i) (∑ j ∈ s, w j • v j) ≤
        w i * (∑ j ∈ s, w j) + w i^2 := by
    rw [inner_sum,mul_sum,mul_sum,← sum_ite_eq_of_mem s i (fun _ => w i^2) hi,
        ← sum_add_distrib]
    refine sum_le_sum fun j hj => ?_
    rw [real_inner_smul_left,real_inner_smul_right]
    by_cases a : i = j
    · subst j
      rw [c.unit i hi,ite_eq_left rfl];exact le_of_eq (by ring)
    · rw [ite_eq_right a]
      linarith [mul_le_mul_of_nonneg_left (c.apart i hi j hj a)
        (mul_nonneg (p i hi) (p j hj))]
  rw [sum_inner,mul_sum,pow_two,sum_mul,← sum_add_distrib]
  exact sum_le_sum row

theorem Code.test (c : Code s v) {u : E} (hu : inner ℝ u u = 1)
    (w : ι → ℝ) (p : ∀ i ∈ s, 0 ≤ w i) :
    2 * (∑ i ∈ s, w i * inner ℝ u (v i)) ≤
      1/2 + (∑ i ∈ s, w i)^2 + ∑ i ∈ s, w i^2 := by
  let a := ∑ i ∈ s, w i • v i
  have h := real_inner_self_nonneg (x:=u - (2:ℝ) • a)
  rw [inner_sub_left,inner_sub_right,inner_sub_right,hu,real_inner_smul_left,
    real_inner_smul_right,real_inner_smul_left,real_inner_smul_right,real_inner_comm u a] at h
  have d : inner ℝ u a = ∑ i ∈ s, w i * inner ℝ u (v i) := by
    simp [a,inner_sum,real_inner_smul_right]
  rw [← d]
  have r := c.quad w p
  change 2*inner ℝ a a ≤ _ at r
  linarith

end
end EpsNets3D.Transversals.Kissing
