module

public import EpsNetsAnalysis.Transversals.Staircase.Extremes

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    {X : I → E} {γ w K : ℝ} {C D : ℕ} {P Q : I → Prop}

theorem finite_offsets [FiniteDimensional ℝ E] (K : ℝ) :
    ∃ Z : Finset E, ∀ γ : ℝ, 0 < γ → ∀ x : E, ‖x‖ ≤ K * γ →
      ∃ z ∈ Z, ‖x - γ • z‖ < γ/2 := by
  obtain ⟨s,_,hf,hs⟩ := finite_cover_balls_of_compact
    (isCompact_closedBall (0:E) K) (show (0:ℝ) < 1/2 by norm_num)
  refine ⟨hf.toFinset,fun γ hg x hx => ?_⟩
  have hm : γ⁻¹ • x ∈ Metric.closedBall (0:E) K := by
    rw [Metric.mem_closedBall,dist_zero_right,norm_smul, Real.norm_eq_abs, abs_of_pos (by positivity)]
    exact (inv_mul_le_iff₀ hg).mpr (by linarith)
  obtain ⟨z,hz⟩ := Set.mem_iUnion.mp (hs hm)
  obtain ⟨h,hz⟩ := Set.mem_iUnion.mp hz
  rw [Metric.mem_ball,dist_eq_norm] at hz
  refine ⟨z,hf.mem_toFinset.mpr h,?_⟩
  have he : x - γ • z = γ • (γ⁻¹ • x - z) := by rw [smul_sub,smul_inv_smul₀ hg.ne']
  rw [he,norm_smul,Real.norm_eq_abs,abs_of_pos hg]
  linarith [mul_lt_mul_of_pos_left hz hg]

theorem samples_by_center [Fintype I] (X : I → E) (a b : E) (γ : ℝ) (Z : Finset E) :
    Samples X γ (2*Z.card) (fun i => ∃ z ∈ Z, ‖off (X i) a b - γ • z‖ < γ/2) := by
  induction Z using Finset.induction_on with
  | empty =>
    refine ⟨∅,by simp,?_⟩
    simp
  | @insert z Z hz ih =>
    have h : Samples X γ 2 (fun i => ‖off (X i) a b - γ • z‖ < γ/2) := by
      apply two_extremes a b
      intro i j hi hj
      have ht := other_side (off (X j) a b) (γ • z) (off (X i) a b)
      exact ht.trans_lt (by linarith)
    refine within_samples (pair_samples h ih) ?_ ?_
    · rintro i ⟨q,hq,hq'⟩
      rcases mem_insert.mp hq with rfl|hm
      · exact Or.inl hq'
      exact Or.inr ⟨q,hm,hq'⟩
    rw [card_insert_of_notMem hz]
    omega

theorem line_samples [Fintype I] {Z : Finset E} (X : I → E) (a b : I)
    (h : ∀ x : E, ‖x‖ ≤ K * γ → ∃ z ∈ Z, ‖x - γ • z‖ < γ/2) (hw : w ≤ K * γ) :
    Samples X γ (2*Z.card) (fun i => ht X i a b ≤ w) := by
  apply within_samples (samples_by_center X (X a) (X b) γ Z) _ le_rfl
  exact fun i hi => h _ (hi.trans hw)

-- 响应所有有裕量的仿射测试，成本既不依赖标号数也不依赖正阈值。
theorem tube_net (E : Type) [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [FiniteDimensional ℝ E] (K : ℝ) :
    ∃ C : ℕ, ∀ (I : Type) [Fintype I] (X : I → E) (γ w : ℝ), 0 < γ → w ≤ K*γ →
      TubeCover X w → ∃ T : Finset I, T.card ≤ C ∧
        ∀ (v : E) (b : ℝ), ‖v‖ ≤ 1 → (∃ i, ⟪v,X i⟫ + b ≤ -γ) →
          ∃ j ∈ T, ⟪v,X j⟫ + b < 0 := by
  obtain ⟨Z,hZ⟩ := finite_offsets (E:=E) K
  refine ⟨8*Z.card,?_⟩
  intro I hI X γ w hg hw hc
  obtain ⟨a,b,c,d,u,v,y,z,cover⟩ := hc
  have h (i j : I) := line_samples X i j (hZ γ hg) hw
  obtain ⟨T,hT,hh⟩ := pair_samples (h a b) (pair_samples (h c d) (pair_samples (h u v) (h y z)))
  refine ⟨T,by omega,?_⟩
  rintro f t hf ⟨i,hi⟩
  obtain ⟨j,hj,he⟩ := hh i (cover i) f hf
  rw [inner_sub_right] at he
  exact ⟨j,hj,by linarith⟩

end
end EpsNets3D.Transversals.Staircase
