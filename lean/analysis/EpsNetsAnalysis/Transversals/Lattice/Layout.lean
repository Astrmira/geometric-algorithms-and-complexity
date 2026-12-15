module

public import EpsNetsAnalysis.Transversals.Lattice.Frame

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell NetGraph Incidence
variable {V E I : Type} [Fintype V] [Fintype E] [Fintype I]

namespace Layout

variable {D : Incidence V E} {P : I → ℤ × ℤ} (A : Layout D P)

theorem hubs (b : Signal E) (p : V → ℕ)
    (hp : ∀ v, Chart.coreH.Plan (A.ports v b) (p v)) :
    ∃ S : Finset (I × I), S.card ≤ ∑ v, p v ∧
      ∀ U : Finset (I × I), S ⊆ U → (∀ e d, b e d = true → A.side e d ∈ U) →
        ∀ v, Hit (Chart.coreH.mapped (A.lab v)).rows U := by
  have bd (v : V) (j : ℕ) (m : j ∈ A.ports v b) : j < Chart.coreH.width :=
    (Chart.dual_witness Chart.checkedH (List.mem_toFinset.mp (mem_filter.mp m).1)).1
  choose R n h using fun v => Chart.coreH.mapped_plan (A.lab v) (hp v) (bd v)
  refine ⟨univ.biUnion R, (card_biUnion_le ..).trans (sum_le_sum fun v _ => n v), ?_⟩
  intro U sub ends v
  apply h v U (fun _ m => sub (mem_biUnion.mpr ⟨v,mem_univ v,m⟩))
  intro j m
  obtain ⟨hj,mj⟩ := mem_filter.mp m
  rw [A.links _ _ (List.mem_toFinset.mp hj)]
  exact ends _ _ mj

theorem wires (b : Signal E) (q : E → ℕ)
    (hq : ∀ e, (A.track e).via (b e false) (b e true) (q e)) :
    ∃ T : Finset (I × I), T.card ≤ ∑ e, q e ∧ (∀ e, Hit (A.line e).rows T) ∧
      ∀ e d, b e d = true → A.side e d ∈ T := by
  choose R n h l r using fun e => (A.routes e).wire (hq e)
  have sub (e : E) : R e ⊆ univ.biUnion R :=
    fun _ m => mem_biUnion.mpr ⟨e,mem_univ e,m⟩
  refine ⟨univ.biUnion R, (card_biUnion_le ..).trans (sum_le_sum fun e _ => n e),
    fun e => Cell.mono (h e) (sub e), ?_⟩
  intro e d m
  apply sub e
  cases d
  · exact l _ m
  · exact r _ m

theorem write (b : Signal E) (p : V → ℕ) (q : E → ℕ)
    (hp : ∀ v, Chart.coreH.Plan (A.ports v b) (p v))
    (hq : ∀ e, (A.track e).via (b e false) (b e true) (q e)) :
    ∃ G, good (distP P) G ∧ cost G ≤ cost (forced (distP P)) + (∑ v, p v) + (∑ e, q e) := by
  obtain ⟨S,ns,h⟩ := A.hubs b p hp
  obtain ⟨T,nt,g,m⟩ := A.wires b q hq
  have z : Hit (allRows A.lab A.line) (S ∪ T) :=
    hit_allRows.mpr ⟨h _ subset_union_left (fun e d on => mem_union_right _ (m e d on)),
      fun e => Cell.mono (g e) subset_union_right⟩
  obtain ⟨G,hG,c⟩ := A.reduction.realize z
  exact ⟨G,hG,by have := card_union_le S T; omega⟩

/-- 从逐行和逐列条件构造双向接口。 -/
def placement : Placement D P where
  distinct := A.distinct
  track := A.track
  k := A.k
  odd := A.odd
  ports := A.ports
  uses := A.uses
  read _ h := A.read h
  write := A.write

theorem budget {k : ℕ} (h : k ≤ Fintype.card V) :
    IndependentYes D k ↔ UndirectedYes (distP P)
      (cost (forced (distP P)) + Fintype.card V * 23 + (∑ e, (A.k e+1)) - k) :=
  A.placement.budget h

theorem exact_cost :
    ∃ (S : Finset V) (G : Graph I),
      D.independent S ∧ (∀ T, D.independent T → T.card ≤ S.card) ∧
      good (distP P) G ∧ (∀ H, good (distP P) H → cost G ≤ cost H) ∧
      cost G + S.card =
        cost (forced (distP P)) + Fintype.card V * 23 + ∑ e, (A.k e+1) :=
  A.placement.exact_cost

end Layout

end
end EpsNets3D.Transversals.Lattice
