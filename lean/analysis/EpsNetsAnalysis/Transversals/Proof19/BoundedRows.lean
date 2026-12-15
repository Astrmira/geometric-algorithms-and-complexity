module

public import EpsNetsAnalysis.Transversals.Proof19.EscapingSide

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open CheckRows
variable {I : Type} [Fintype I] {F : Maps I 3} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I 3))} {X Y : Finset I} {q : ℕ}

theorem extend_matching (n : Fintype.card I = 2050*q) (g : Escapes F q)
    (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B)
    (ab : A.card ≤ B.card+1) (ba : B.card ≤ A.card+1)
    (l : X.card < q) (r : Y.card < q) :
    ∃ e : Edge I 3, e.2 ∉ X ∧ F e.1 e.2 ∉ Y ∧ notices σ A e ∧ notices σ B e := by
  by_contra! h
  change NoCross σ A B X Y at h
  have u := crowded σ n g m d ab l r h
  have v := crowded σ n g (by rwa [union_comm] : MaxInd (graph σ) (B ∪ A))
    d.symm ba l r (turn σ h)
  have split : Disjoint (onLeft σ A \ (X ∪ Y)) (onLeft σ B \ (X ∪ Y)) := by
    apply disjoint_left.mpr
    intro i a b
    obtain ⟨x,k⟩ := mem_sdiff.mp a
    have f : F 0 i ∉ Y := by rw [g.fixed]; exact fun t => k (mem_union_right _ t)
    have see := (mem_filter.mp (mem_sdiff.mp b).1).2
    exact h (0,i) (fun t => k (mem_union_left _ t)) f
      ⟨0,(mem_filter.mp x).2⟩ ⟨0,see⟩
  have cap := (card_union_of_disjoint split).symm.le.trans (card_le_univ _)
  omega

theorem all_splits (n : Fintype.card I = 2050*q) (g : Escapes F q)
    (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B)
    (ab : A.card ≤ B.card+1) (ba : B.card ≤ A.card+1) :
    RowsAt σ A B q :=
  of_partners σ q m d
    (matching_of_fresh σ q (fun l r => extend_matching σ n g m d ab ba l r))

/-- 三张置换表给出短变量环，无需引入外部扩张图定理。 -/
theorem bounded_family (q : ℕ) (hp : 0 < q) :
    ∃ F : Maps (Fin (2050*q)) 3,
      Nonempty (Rotation (tag F)) ∧
      (∀ c, Function.Injective (fun i => tag F (c,i))) ∧
      (∀ v, (occurrences F v).card ≤ 12) ∧
      Fintype.card (Clauses (Fin (2050*q)) 3) = 24600*q ∧
      Fintype.card (Node (Clauses (Fin (2050*q)) 3)) = 9*(24600*q) ∧
      ∀ σ : Rotation (tag F),
        (∃ x, Satisfies (graph σ) x) ∧
        ∀ A B, MaxInd (graph σ) (A ∪ B) → Disjoint A B →
          A.card ≤ B.card+1 → B.card ≤ A.card+1 → RowsAt σ A B q := by
  have side := Fintype.card_fin (2050*q)
  obtain ⟨F,g⟩ := Limited.tables side hp
  have card : Fintype.card (Clauses (Fin (2050*q)) 3) = 24600*q := by
    rw [clause_count,side]; omega
  refine ⟨F,rotations _,distinct F,?_,card,?_,?_⟩
  · intro v
    rw [count_occurrences]
    cases v <;> norm_num
  · simp only [Node,Occ,Fintype.card_sum,Fintype.card_prod,Fintype.card_bool,Fintype.card_fin,card]
    omega
  · intro σ
    exact ⟨⟨_,extends_bits σ (fun _ => false)⟩,fun _ _ => all_splits σ side g⟩

end
end EpsNets3D.Transversals.Hard.Limited
