module

public import EpsNetsAnalysis.Transversals.Proof19.CycleSlots

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open CheckRows
variable {I : Type} [Fintype I] {F : Maps I 3} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I 3))} {X Y : Finset I} {q : ℕ}

theorem transfer_right (m : MaxInd (graph σ) (A ∪ B)) (h : NoCross σ A B X Y)
    {i : I} (u : i ∈ onLeft σ B) (l : i ∉ X) (j : Fin 3) (r : F j i ∉ Y) :
    F j i ∈ onRight σ B := by
  have t := (input_cover σ m (j,i) 1).resolve_left
    (fun p => h (j,i) l r ⟨1,p⟩ ⟨0,(mem_filter.mp u).2⟩)
  exact mem_filter.mpr ⟨mem_univ _,t⟩

theorem transfer_left (g : Escapes F q) (m : MaxInd (graph σ) (A ∪ B))
    (h : NoCross σ A B X Y) {i : I} (u : i ∈ onRight σ B) (v : i ∉ X ∪ Y) :
    i ∈ onLeft σ B := by
  have l : i ∉ X := fun b => v (mem_union_left _ b)
  have r : F 0 i ∉ Y := by rw [g.fixed]; exact fun b => v (mem_union_right _ b)
  have see : Sees (graph σ) B (inputs F (0,i) 1) := by
    change Sees (graph σ) B (.inl (true,F 0 i))
    rw [g.fixed]
    exact (mem_filter.mp u).2
  have t := (input_cover σ m (0,i) 0).resolve_left
    (fun p => h (0,i) l r ⟨0,p⟩ ⟨1,see⟩)
  exact mem_filter.mpr ⟨mem_univ _,t⟩

/-- 删除已匹配的端点后，若没有新边，则每一侧可见的左主变量只能映入自身或删除集。 -/
theorem trapped (g : Escapes F q) (m : MaxInd (graph σ) (A ∪ B))
    (h : NoCross σ A B X Y) {i : I} (v : i ∈ onLeft σ B \ (X ∪ Y)) (j : Fin 3) :
    F j i ∈ (onLeft σ B \ (X ∪ Y)) ∪ (X ∪ Y) := by
  by_cases r : F j i ∈ X ∪ Y
  · exact mem_union_right _ r
  obtain ⟨u,l⟩ := mem_sdiff.mp v
  have z := transfer_right σ m h u (fun a => l (mem_union_left _ a)) j
    (fun a => r (mem_union_right _ a))
  exact mem_union_left _ (mem_sdiff.mpr ⟨transfer_left σ g m h z r,r⟩)

theorem crowded (n : Fintype.card I = 2050*q) (g : Escapes F q)
    (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B) (bal : A.card ≤ B.card+1)
    (l : X.card < q) (r : Y.card < q) (h : NoCross σ A B X Y) :
    1025*q < (onLeft σ B \ (X ∪ Y)).card := by
  have b := card_union_le X Y
  have sub : onRight σ B \ (X ∪ Y) ⊆ onLeft σ B \ (X ∪ Y) := by
    intro i v
    obtain ⟨u,z⟩ := mem_sdiff.mp v
    exact mem_sdiff.mpr ⟨transfer_left σ g m h u z,z⟩
  have x := restore_size (onLeft σ B) (X ∪ Y)
  have y := restore_size (onRight σ B) (X ∪ Y)
  have yz := card_le_card sub
  have k := edge_minor σ m h
  have j : (onLeft σ B \ X).card ≤ (onLeft σ B).card := card_le_card sdiff_subset
  have lim := marked_limit σ (subset_free _ m.1 (subset_union_right (s₁:=A)))
  have size := maximal_size _ m
  rw [card_union_of_disjoint d] at size
  rw [clause_count,n] at lim size
  have low : 32*q ≤ (onLeft σ B \ (X ∪ Y)).card := by omega
  by_contra! small
  obtain ⟨a,i,u,v⟩ := g.leave _ _ low small (show (X ∪ Y).card ≤ 2*q by omega)
  exact v (trapped σ g m h u a)

end
end EpsNets3D.Transversals.Hard.Limited
