module

public import EpsNetsAnalysis.Transversals.Stability.Active

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {A E : Type} [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {L : A → E →ₗ[ℝ] ℝ} {s : A → ℝ}


variable {X : Type} [TopologicalSpace X] [CompactSpace X] [T2Space X]
  [Fintype A] [Nonempty A] {R : X → A → E →ₗ[ℝ] ℝ}

/-- 参数、法向量同时变化时，将闭条件投影到参数轴。 -/
theorem clopen (r : ∀ i, s i ≠ 0) (g : ∀ t, Free (R t))
    (c : ∀ i, Continuous (fun z : X × E => R z.1 i z.2)) :
    IsClopen {t | Pattern (R t) s} := by
  let D := (Set.univ : Set X) ×ˢ Metric.sphere (0:E) 1
  have d : IsCompact D := isCompact_univ.prod (isCompact_sphere _ _)
  constructor
  · have h : IsClosed (⋂ i, {z : X × E | 0 ≤ s i * R z.1 i z.2}) :=
      isClosed_iInter fun i => isClosed_le continuous_const (continuous_const.mul (c i))
    have e : {t | Pattern (R t) s} =
        Prod.fst '' (D ∩ ⋂ i, {z : X × E | 0 ≤ s i * R z.1 i z.2}) := by
      ext t
      simp only [Set.mem_ofPred_eq,(g t).normalized r,Set.mem_image,Set.mem_inter_iff,D,
        Set.mem_prod,Set.mem_univ,true_and,Set.mem_iInter]
      constructor
      · rintro ⟨x,p,u⟩
        exact ⟨(t,x),⟨p,u⟩,rfl⟩
      rintro ⟨⟨y,x⟩,⟨p,u⟩,rfl⟩
      exact ⟨x,p,u⟩
    rw [e]
    exact ((d.inter_right h).image continuous_fst).isClosed
  have h : IsOpen (⋂ i, {z : X × E | 0 < s i * R z.1 i z.2}) :=
    isOpen_iInter_of_finite fun i => isOpen_lt continuous_const (continuous_const.mul (c i))
  have e : {t | Pattern (R t) s} =
      Prod.fst '' (⋂ i, {z : X × E | 0 < s i * R z.1 i z.2}) := by
    ext t
    simp only [Set.mem_ofPred_eq,Pattern,Set.mem_image,Set.mem_iInter]
    constructor
    · rintro ⟨x,u⟩
      exact ⟨(t,x),u,rfl⟩
    rintro ⟨⟨y,x⟩,u,rfl⟩
    exact ⟨x,u⟩
  rw [e]
  exact isOpenMap_fst _ h

theorem continuation [PreconnectedSpace X] (r : ∀ i, s i ≠ 0) (g : ∀ t, Free (R t))
    (c : ∀ i, Continuous (fun z : X × E => R z.1 i z.2)) (a b : X) :
    Pattern (R a) s ↔ Pattern (R b) s := by
  change a ∈ {t | Pattern (R t) s} ↔ b ∈ {t | Pattern (R t) s}
  rcases isClopen_iff.mp (clopen r g c) with e|e <;> simp [e]

end
end EpsNets3D.Transversals.Stability
