module

public import EpsNetsAnalysis.Transversals.Remaining.Atomize

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob MeasureTheory
open scoped Classical
noncomputable section

variable {X J : Type} [TopologicalSpace X] [CompactSpace X]

-- 元组允许重复坐标，故正整数个名额能同时容纳更小的有限网。
theorem compact_net [Nonempty X] (W : J → Set X) (closed : ∀ j, IsClosed (W j))
    {M : ℝ} (m : 0 ≤ M)
    (each : ∀ T : Finset J, ∃ S : Finset X, (S.card:ℝ) ≤ M ∧ ∀ j ∈ T, ∃ x ∈ S, x ∈ W j) :
    ∃ S : Finset X, (S.card:ℝ) ≤ M ∧ ∀ j, ∃ x ∈ S, x ∈ W j := by
  let m0 := ⌊M⌋₊
  let C := fun j => ⋃ i : Fin m0, {z : Fin m0 → X | z i ∈ W j}
  have cl (j) : IsClosed (C j) :=
    isClosed_iUnion_of_finite (fun i => (closed j).preimage (continuous_apply i))
  have fip (T : Finset J) :
      (Set.univ ∩ ⋂ j ∈ T,C j).Nonempty := by
    obtain ⟨S,cap,cover⟩ := each T
    have small : Fintype.card S ≤ Fintype.card (Fin m0) := by
      rw [Fintype.card_coe,Fintype.card_fin]; exact Nat.le_floor cap
    obtain ⟨e⟩ := Function.Embedding.nonempty_of_card_le small
    let z := Function.extend e (Subtype.val : S → X) (fun _ => Classical.arbitrary X)
    refine ⟨z,Set.mem_univ _,Set.mem_iInter₂.mpr ?_⟩
    intro j u
    obtain ⟨x,t,a⟩ := cover _ u
    refine Set.mem_iUnion.mpr ⟨e ⟨x,t⟩,?_⟩
    change z (e ⟨x,t⟩) ∈ W j
    unfold z
    rw [e.injective.extend_apply]
    exact a
  obtain ⟨z,_,hit⟩ := isCompact_univ.inter_iInter_nonempty C cl fip
  refine ⟨univ.image z,?_,?_⟩
  · have h : (univ.image z).card ≤ m0 := card_image_le.trans (by simp)
    exact (Nat.cast_le.mpr h).trans (Nat.floor_le m)
  intro j
  obtain ⟨i,a⟩ := Set.mem_iUnion.mp (Set.mem_iInter.mp hit j)
  exact ⟨_,mem_image_of_mem z (mem_univ i),a⟩

variable [MeasurableSpace X]

omit [TopologicalSpace X] [CompactSpace X] in
theorem shrink_open (μ : Measure X) [IsProbabilityMeasure μ] (f : X → ℝ) {ρ t : ℝ}
    (h : t < μ.real {x | f x < ρ}) :
    ∃ b < ρ, t ≤ μ.real {x | f x ≤ b} := by
  obtain ⟨u,m,lt,v⟩ := exists_seq_strictMono_tendsto ρ
  let W := fun i => {x | f x ≤ u i}
  have inc : Monotone W := fun i j l _ a => le_trans a (m.monotone l)
  have eq : (⋃ i, W i) = {x | f x < ρ} := by
    ext x
    constructor
    · intro a
      obtain ⟨i,b⟩ := Set.mem_iUnion.mp a
      exact lt_of_le_of_lt b (lt i)
    · intro a
      obtain ⟨i,z⟩ := (v.eventually_const_lt (show f x < ρ from a)).exists
      exact Set.mem_iUnion.mpr ⟨i,z.le⟩
  have a := (ENNReal.tendsto_toReal (measure_ne_top μ (⋃ i,W i))).comp
    (tendsto_measure_iUnion_atTop inc)
  rw [eq] at a
  obtain ⟨i,b⟩ := (a.eventually_const_lt h).exists
  exact ⟨u i,lt i,b.le⟩

end
end EpsNets3D.Transversals.GridEntropy
