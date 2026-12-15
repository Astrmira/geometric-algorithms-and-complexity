module

public import EpsNetsAnalysis.Transversals.Staircase.Evaluation

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    {X : I → E} {γ w K : ℝ} {C D : ℕ} {P Q : I → Prop}

-- 同一个标号子集同时近似所有方向的最小支撑值。
def Samples (X : I → E) (γ : ℝ) (C : ℕ) (P : I → Prop) : Prop :=
  ∃ T : Finset I, T.card ≤ C ∧ ∀ i, P i → ∀ v : E, ‖v‖ ≤ 1 →
    ∃ j ∈ T, ⟪v,X j-X i⟫ < γ

theorem pair_samples (a : Samples X γ C P) (b : Samples X γ D Q) :
    Samples X γ (C+D) (fun i => P i ∨ Q i) := by
  obtain ⟨A,hA,tA⟩ := a
  obtain ⟨B,hB,tB⟩ := b
  refine ⟨A ∪ B, (card_union_le A B).trans (Nat.add_le_add hA hB),?_⟩
  intro i hi v hv
  rcases hi with hp|hq
  · obtain ⟨j,hj,h⟩ := tA i hp v hv
    exact ⟨j,mem_union_left _ hj,h⟩
  obtain ⟨j,hj,h⟩ := tB i hq v hv
  exact ⟨j,mem_union_right _ hj,h⟩

theorem within_samples (h : Samples X γ C P) (hq : ∀ i, Q i → P i) (hc : C ≤ D) :
    Samples X γ D Q := by
  obtain ⟨A,hA,h⟩ := h
  exact ⟨A,hA.trans hc,fun i hi => h i (hq i hi)⟩

theorem shifted_extreme {x y a b v : E} (hv : ‖v‖ ≤ 1)
    (hr : ‖off y a b - off x a b‖ < γ)
    (ht : (along y a b - along x a b) * ⟪v,b-a⟫ ≤ 0) :
    ⟪v,y-x⟫ < γ := by
  have he : y-x = off y a b - off x a b + (along y a b - along x a b) • (b-a) := by
    unfold off
    rw [sub_smul]
    abel
  rw [he,inner_add_right,real_inner_smul_right]
  have h := abs_real_inner_le_norm v (off y a b - off x a b)
  exact (add_le_of_nonpos_right ht).trans_lt
    (((le_abs_self _).trans h).trans_lt ((mul_le_of_le_one_left (norm_nonneg _) hv).trans_lt hr))

theorem two_extremes [Fintype I] (a b : E)
    (small : ∀ i j, P i → P j → ‖off (X j) a b - off (X i) a b‖ < γ) :
    Samples X γ 2 P := by
  let S := univ.filter P
  by_cases h : S.Nonempty
  · obtain ⟨u,hu,lo⟩ := S.exists_min_image (fun i => along (X i) a b) h
    obtain ⟨z,hz,hi⟩ := S.exists_max_image (fun i => along (X i) a b) h
    refine ⟨{u,z}, ?_, ?_⟩
    · exact (card_insert_le _ _).trans (by simp)
    intro i hP v hv
    have hS : i ∈ S := mem_filter.mpr ⟨mem_univ _,hP⟩
    rcases le_total 0 ⟪v,b-a⟫ with hp|hn
    · exact ⟨u,by simp,shifted_extreme hv (small i u hP (mem_filter.mp hu).2)
        (mul_nonpos_of_nonpos_of_nonneg (sub_nonpos.mpr (lo i hS)) hp)⟩
    exact ⟨z,by simp,shifted_extreme hv (small i z hP (mem_filter.mp hz).2)
        (mul_nonpos_of_nonneg_of_nonpos (sub_nonneg.mpr (hi i hS)) hn)⟩
  exact ⟨∅,by simp,fun i hi => False.elim (h ⟨i,mem_filter.mpr ⟨mem_univ _,hi⟩⟩)⟩

end
end EpsNets3D.Transversals.Staircase
