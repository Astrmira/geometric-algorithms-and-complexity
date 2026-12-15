module

public import EpsNetsAnalysis.Transversals.Proof17.Scaled

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

/-- 全部候选点都有严格的暴露方向。 -/
def ConvexTable (R : I → J → Prop) : Prop :=
  ∃ v : I → Space 3, SeenBy R v ∧ points v univ = univ

omit [Fintype I] in
theorem seen_spatial (s : SeenBy R v) : Spatial R := by
  choose a b h using s
  exact ⟨v,a,b,fun i j => h j i⟩

theorem normal (h : points v univ = univ) (i : I) :
    ∃ a : Score, a ≠ 0 ∧ ∀ j, j ≠ i → a (v j) < a (v i) := by
  obtain ⟨a,b⟩ := (mem_filter.mp (show i ∈ points v univ by rw [h];simp)).2
  by_cases p : a = 0
  · have g : Nontrivial Score := by
      apply Module.nontrivial_of_finrank_pos (R:=ℝ)
      rw [← finrank_top,Fan.score_dim]
      decide
    obtain ⟨w,u⟩ := exists_ne (0 : Score)
    exact ⟨w,u,fun j t => False.elim (by have := b j (mem_univ j) t;simp [p] at this)⟩
  exact ⟨a,p,fun j => b j (mem_univ _)⟩

omit [Fintype I] in
theorem tangents {a : Score} (p : a ≠ 0) :
    ∃ (b : Score) (u d : Space 3), a u = 0 ∧ a d = 1 ∧ b u = 1 ∧ b d = 0 := by
  obtain ⟨z,e⟩ := Atlas.frame p
  let b := z ((1,0),0)
  let f : Score →ₗ[ℝ] ℝ := ((LinearMap.fst ℝ ℝ ℝ).comp
    (LinearMap.fst ℝ Atlas.Plane ℝ)).comp z.symm.toLinearMap
  let g : Score →ₗ[ℝ] ℝ := (LinearMap.snd ℝ Atlas.Plane ℝ).comp z.symm.toLinearMap
  obtain ⟨u,w⟩ := (Module.evalEquiv ℝ (Space 3)).surjective f
  obtain ⟨d,r⟩ := (Module.evalEquiv ℝ (Space 3)).surjective g
  have l (c : Score) : c u = (z.symm c).1.1 := congrArg (fun t => t c) w
  have k (c : Score) : c d = (z.symm c).2 := congrArg (fun t => t c) r
  exact ⟨b,u,d,by rw [l,← e,z.symm_apply_apply];rfl,by rw [k,← e,z.symm_apply_apply];rfl,
    by rw [l];unfold b;rw [z.symm_apply_apply],by rw [k];unfold b;rw [z.symm_apply_apply]⟩

theorem nearby [Fintype J] (r : SeenBy R v) {y : ℝ → I → Space 3}
    (c : ∀ i, Continuous (fun t => y t i)) (u : ∀ i, y 0 i = v i) :
    ∀ᶠ t in 𝓝 (0:ℝ), SeenBy R (y t) := by
  refine eventually_all.mpr fun j => ?_
  obtain ⟨a,b,d⟩ := r j
  obtain ⟨m,g,z⟩ := FreeSites.threshold v a b
  have p (i) : Tendsto (fun t => a (y t i)) (𝓝 (0:ℝ)) (𝓝 (a (v i))) := by
    rw [← u]
    exact (a.continuous_of_finiteDimensional.comp (c i)).continuousAt
      (x:=(0:ℝ)) |>.tendsto
  have l : ∀ᶠ t in 𝓝 (0:ℝ), ∀ i, R i j ↔ m < a (y t i) := by
    refine eventually_all.mpr fun i => ?_
    by_cases h : R i j
    · exact ((p i).eventually (lt_mem_nhds (z i ((d i).mp h)))).mono fun _ v =>
        iff_of_true h v
    exact ((p i).eventually (gt_mem_nhds ((le_of_not_gt (mt (d i).mpr h)).trans_lt g))).mono
      fun _ v => iff_of_false h (not_lt.mpr (le_of_lt v))
  exact l.mono fun _ h => ⟨a,m,h⟩

end
end EpsNets3D.Transversals.Records.Large
