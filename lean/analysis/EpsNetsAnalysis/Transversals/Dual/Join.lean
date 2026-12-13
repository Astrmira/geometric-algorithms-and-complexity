module

public import EpsNetsAnalysis.Transversals.Dual.Cross

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

variable [Nonempty V]

theorem old_trace (s : J ⊆ I) (h : Pending M K I U) (p : x ∈ live M K U \ crossed M K I J U) :
    x ∈ live M (K ∪ J) (live M (I \ J) U) ∧
    pick M (K ∪ J) x = pick M K x ∧ ¬(labels M J x).Nonempty := by
  obtain ⟨a,b⟩ := mem_sdiff.mp p
  have z : x ∈ live M (I \ J) U := by
    by_contra g
    exact b (mem_sdiff.mpr ⟨a,g⟩)
  have r := pick_hit a
  have e : pick M K x ∈ K ∪ J := mem_union_left _ r.1
  have w := live_mem.mpr ⟨z,_,mem_labels.mpr ⟨e,r.2⟩⟩
  exact ⟨w,((h.join s).hit_eq w e r.2).symm,fun u => b ((crossed_mem s h).mpr ⟨a,u⟩)⟩

theorem new_trace (p : x ∈ fresh M K I J U) :
    x ∈ U ∧ pick M (K ∪ J) x ∈ J ∧ M (pick M (K ∪ J) x) x ∧ ∀ i ∈ K, ¬M i x := by
  obtain ⟨a,b⟩ := mem_sdiff.mp p
  have w := (live_mem.mp (live_mem.mp a).1).1
  have q := pick_hit a
  have n : ∀ i ∈ K, ¬M i x := fun i r u => b (live_mem.mpr ⟨w,_,mem_labels.mpr ⟨r,u⟩⟩)
  exact ⟨w,(mem_union.mp q.1).resolve_left (fun k => n _ k q.2),q.2,n⟩

theorem no_split (s : J ⊆ I) (h : Pending M K I U) (g : Gap M K J U) :
    NoSplit (live M K U \ crossed M K I J U) (fresh M K I J U) (pick M (K ∪ J)) := by
  intro x a y b z c l m e
  obtain ⟨p,w,t,n⟩ := new_trace a
  obtain ⟨q,_,r,v⟩ := new_trace c
  have o := (mem_sdiff.mp b).1
  have i := pick_hit o
  have k := g _ i.1 _ w _ p _ (live_mem.mp o).1 _ q l m t (n _ i.1) i.2
    (by rw [e]; exact r) (v _ i.1)
  exact (old_trace s h b).2.2 ⟨_,mem_labels.mpr ⟨w,k⟩⟩

theorem merge_rows (s : J ⊆ I) (h : Pending M K I U) :
    live M (K ∪ J) (live M (I \ J) U) =
      live M K U \ crossed M K I J U ∪ fresh M K I J U := by
  apply Subset.antisymm
  · intro x a
    by_cases e : x ∈ live M K U
    · exact mem_union_left _ (mem_sdiff.mpr ⟨e,fun p => (mem_sdiff.mp p).2 (live_mem.mp a).1⟩)
    exact mem_union_right _ (mem_sdiff.mpr ⟨a,e⟩)
  intro x a
  exact (mem_union.mp a).elim (fun p => (old_trace s h p).1) (fun p => (mem_sdiff.mp p).1)

theorem fresh_image :
    (fresh M K I J U).image (pick M (K ∪ J)) ⊆ J := by
  intro i p
  obtain ⟨x,e,rfl⟩ := mem_image.mp p
  exact (new_trace e).2.1

theorem new_budget (s : J ⊆ I) (h : Pending M K I U) (g : Gap M K J U)
    (c : Local J L M) :
    runs (pick M (K ∪ J)) (live M (K ∪ J) (live M (I \ J) U)) ≤
      runs (pick M K) (live M K U \ crossed M K I J U) + (L*J.card+2) + J.card := by
  rw [merge_rows s h]
  apply (no_split s h g).weave.trans
  apply Nat.add_le_add _ (card_le_card fresh_image)
  apply Nat.add_le_add (runs_congr (fun _ w => (old_trace s h w).2.1)).le
  apply c.single fresh_image
  intro x a
  refine ⟨(new_trace a).2.2.1,fun y b t => ?_⟩
  exact (h.join s).hit_eq (mem_sdiff.mp a).1 (mem_union_right _ (new_trace b).2.1) t

end
end EpsNets3D.Transversals.Dual
