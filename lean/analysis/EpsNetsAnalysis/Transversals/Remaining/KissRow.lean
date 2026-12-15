module

public import EpsNetsAnalysis.Transversals.Remaining.KissAggregate

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

variable {E : Type*} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
variable {ι : Type*} {s : Finset ι} {v : ι → E} {u : E}

theorem unit_upper {x y : E} (a : inner ℝ x x = 1) (b : inner ℝ y y = 1) :
    inner ℝ x y ≤ 1 := by
  have h := real_inner_self_nonneg (x:=x-y)
  rw [inner_sub_left,inner_sub_right,inner_sub_right,a,b,real_inner_comm x y] at h
  linarith

theorem Code.cap (c : Code s v) (hu : inner ℝ u u = 1)
    (h : ∀ i ∈ s, 71/100 ≤ inner ℝ u (v i)) :
    ∑ i ∈ s, f (-inner ℝ u (v i)) ≤ 1147 := by
  by_cases b : s.card = 0
  · simp [card_eq_zero.mp b]
  by_cases n : s.card = 1
  · obtain ⟨i,rfl⟩ := card_eq_one.mp n
    rw [sum_singleton]
    exact one (h _ (mem_singleton_self i)) (unit_upper hu (c.unit _ (mem_singleton_self i)))
  have m : 2 ≤ s.card := by omega
  have ht (i : ι) (hi : i ∈ s) : 0 ≤ shift u (v i) := sub_nonneg.mpr (h i hi)
  refine (sum_le_sum (s:=s) (g:=fun i => 8431*shift u (v i)^2+2338*shift u (v i))
    (fun i hi => many (h i hi) (unit_upper hu (c.unit i hi)))).trans ?_
  rw [sum_add_distrib,← mul_sum,← mul_sum]
  exact aggregate (c.total hu) (sum_squares_le ht) (c.second hu ht m) (sum_nonneg ht)

theorem Code.row (c : Code s v) {i : ι} (hi : i ∈ s) :
    ∑ j ∈ s, f (inner ℝ (v i) (v j)) ≤ 6499 := by
  let a := (s.erase i).filter fun j => 71/100 ≤ inner ℝ (-v i) (v j)
  have w : a ⊆ s.erase i := filter_subset _ _
  have e := (c.mono (w.trans (erase_subset _ _))).cap
    (u := -v i) (by rw [inner_neg_left,inner_neg_right,neg_neg,c.unit _ hi])
    (fun j h => (mem_filter.mp h).2)
  simp only [inner_neg_left,neg_neg] at e
  have q : (∑ j ∈ s.erase i, f (inner ℝ (v i) (v j))) ≤
      ∑ j ∈ a, f (inner ℝ (v i) (v j)) := by
    apply sum_le_sum_of_subset_of_nonpos w
    intro j hj hz
    have t := mem_erase.mp hj
    have g : ¬71/100 ≤ inner ℝ (-v i) (v j) := fun k => hz (mem_filter.mpr ⟨hj,k⟩)
    rw [inner_neg_left] at g
    have d := c.apart i hi j t.2 (Ne.symm t.1)
    simpa only [neg_neg] using nonpos (x:=-inner ℝ (v i) (v j)) (by linarith) (le_of_not_ge g)
  rw [← add_sum_erase _ _ hi,c.unit _ hi,f_one]
  linarith

theorem Code.bill (c : Code s v) :
    (∑ i ∈ s, ∑ j ∈ s, f (inner ℝ (v i) (v j))) ≤ (s.card:ℝ)*6499 := by
  simpa only [sum_const,nsmul_eq_mul] using sum_le_sum (s:=s) (fun _ hi => c.row hi)

end
end EpsNets3D.Transversals.Kissing
