module

public import EpsNetsAnalysis.Transversals.Dual.Join

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {M : V → ℝ → Prop} {K I J : Finset V}
  {U S : Finset ℝ} {x y z : ℝ} {i j : V} {L : ℕ}

variable [Nonempty V]

omit [Nonempty V] in
theorem resolved_eq (s : J ⊆ I) (p : x ∈ resolved M K I J U) :
    labels M J x = labels M (K ∪ I) x := by
  obtain ⟨a,b⟩ := mem_sdiff.mp p
  obtain ⟨t,n⟩ := mem_sdiff.mp a
  refine Subset.antisymm (lbl_sub _ _ (s.trans subset_union_right)) ?_
  intro j r
  obtain ⟨e,u⟩ := mem_labels.mp r
  have y : j ∈ I := (mem_union.mp e).resolve_left (fun q => b
    (live_mem.mpr ⟨t,j,mem_labels.mpr ⟨q,u⟩⟩))
  refine mem_labels.mpr ⟨?_,u⟩
  by_contra v
  exact n (live_mem.mpr ⟨t,j,mem_labels.mpr ⟨mem_sdiff.mpr ⟨y,v⟩,u⟩⟩)

omit [Nonempty V] in
theorem resolved_count [Fintype V] (s : J ⊆ I) (h : Pending M K I U) (c : Local J L M) :
    (resolved M K I J U).card ≤ 16*(L*J.card+1)+1 := by
  have u : resolved M K I J U ⊆ U := sdiff_subset.trans sdiff_subset
  apply c.double
  · intro x p
    rw [resolved_eq s p]
    exact h.two _ (u p)
  intro x a y b e
  apply h.unique (u a) (u b)
  rw [←resolved_eq s a,←resolved_eq s b,e]

theorem crossed_count (s : J ⊆ I) (h : Pending M K I U) (g : Gap M K J U) :
    (crossed M K I J U).card + runs (pick M K) (live M K U \ crossed M K I J U) ≤
      runs (pick M K) (live M K U) + 2*J.card := by
  apply ((guard_cross s h g).save sdiff_subset (crossed_inj s h)).trans
  apply Nat.add_le_add_left
  apply Nat.mul_le_mul_left
  apply card_le_card
  intro i p
  obtain ⟨x,r,rfl⟩ := mem_image.mp p
  obtain ⟨a,d⟩ := (crossed_mem s h).mp r
  exact (pick_hit (live_mem.mpr ⟨(live_mem.mp a).1,d⟩)).1

def debt (M : V → ℝ → Prop) (K : Finset V) (U : Finset ℝ) :=
  runs (pick M K) (live M K U)

def fee (L : ℕ) := 17*L+23

theorem add_layer [Fintype V] (s : J ⊆ I) (q : J.Nonempty)
    (h : Pending M K I U) (g : Gap M K J U) (c : Local J L M) :
    U.card + debt M (K ∪ J) (live M (I \ J) U) + 1 ≤
      (live M (I \ J) U).card + debt M K U + fee L*J.card := by
  have v : U ⊆ live M (I \ J) U ∪ (crossed M K I J U ∪ resolved M K I J U) := by
    intro x p
    by_cases b : x ∈ live M (I \ J) U
    · exact mem_union_left _ b
    apply mem_union_right
    by_cases e : x ∈ live M K U
    · exact mem_union_left _ (mem_sdiff.mpr ⟨e,b⟩)
    exact mem_union_right _ (mem_sdiff.mpr ⟨mem_sdiff.mpr ⟨p,b⟩,e⟩)
  have w := (card_le_card v).trans ((card_union_le _ _).trans
    (Nat.add_le_add_left (card_union_le _ _) _))
  unfold debt fee
  linarith only [w,resolved_count s h c,crossed_count s h g,new_budget s h g c,card_pos.mpr q]

end
end EpsNets3D.Transversals.Dual
