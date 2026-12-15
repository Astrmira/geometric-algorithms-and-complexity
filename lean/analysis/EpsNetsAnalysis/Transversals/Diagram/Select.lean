module

public import EpsNetsAnalysis.Transversals.Diagram.Count

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}

namespace Frame
variable {D : Frame I}

/-- 从有限个禁用斜率中选取一个外部值。 -/
theorem shear [Fintype I] (A B : I → ℝ)
    (h : ∀ i j, A i = A j → B i = B j → i = j) :
    ∃ b : ℝ, Function.Injective (fun i => A i + b * B i) := by
  let W := univ.image fun e : I × I => (A e.1-A e.2)/(B e.2-B e.1)
  obtain ⟨b,_,n⟩ := (Set.Ioo_infinite (show (-1:ℝ)<1 by norm_num)).exists_notMem_finset W
  refine ⟨b,?_⟩
  intro i j e
  dsimp only at e
  by_cases v : B i = B j
  · rw [v] at e
    exact h i j (add_right_cancel e) v
  exfalso
  apply n
  refine mem_image.mpr ⟨(i,j),mem_univ _,?_⟩
  change (A i-A j)/(B j-B i) = b
  rw [div_eq_iff (sub_ne_zero.mpr (Ne.symm v))]
  linarith

/-- 先取最大值，再沿单射方向打破并列。所选点保持原目标上的最大值。 -/
theorem break_max [Fintype I] (A B : I → ℝ) (v : Function.Injective B)
    (t : I) (a : 0 < A t) :
    ∃ (j : I) (b : ℝ), 0 < A j ∧ 0 < A j + b * B j ∧
      ∀ k, k ≠ j → A k + b * B k < A j + b * B j := by
  obtain ⟨r,_,m⟩ := exists_max_image univ A ⟨t,mem_univ _⟩
  let Z := univ.filter fun i => A i = A r
  obtain ⟨j,mj,p⟩ := exists_max_image Z B ⟨r,mem_filter.mpr ⟨mem_univ _,rfl⟩⟩
  have e := (mem_filter.mp mj).2
  have g : 0 < A j := (a.trans_le (m t (mem_univ t))).trans_eq e.symm
  let limit := fun k => (A j-A k)/(B k-B j)
  let P := univ.filter fun k => B j < B k
  let W := insert (A j / (|B j|+1)) (P.image limit)
  have u : W.Nonempty := ⟨_,mem_insert_self ..⟩
  have h : ∀ x ∈ W, 0 < x := by
    intro x mx
    rcases mem_insert.mp mx with rfl | mx
    · exact div_pos g (by positivity)
    obtain ⟨k,mk,rfl⟩ := mem_image.mp mx
    have gt := (mem_filter.mp mk).2
    apply div_pos _ (sub_pos.mpr gt)
    apply sub_pos.mpr
    rw [e]
    exact (m k (mem_univ _)).lt_of_ne (fun f => gt.not_ge (p _ (mem_filter.mpr ⟨mem_univ _,f⟩)))
  obtain ⟨b,bp,bu⟩ := exists_between (h _ (min'_mem _ u))
  have bl := fun x mx => bu.trans_le (min'_le W x mx)
  refine ⟨j,b,g,?_,?_⟩
  · have z := (lt_div_iff₀ (show 0 < |B j|+1 by positivity)).mp
      (bl _ (mem_insert_self ..))
    nlinarith only [bp,z,mul_le_mul_of_nonneg_left (neg_le_abs (B j)) bp.le]
  intro k nk
  have le := m k (mem_univ _)
  rcases (v.ne nk).lt_or_gt with ub|ub
  · exact add_lt_add_of_le_of_lt (le.trans_eq e.symm) (mul_lt_mul_of_pos_left ub bp)
  have w := bl _ (mem_insert_of_mem (mem_image.mpr
    ⟨k,mem_filter.mpr ⟨mem_univ _,ub⟩,rfl⟩))
  have a' := (lt_div_iff₀ (sub_pos.mpr ub)).mp w
  linarith
end Frame

end
end EpsNets3D.Transversals.Diagram
