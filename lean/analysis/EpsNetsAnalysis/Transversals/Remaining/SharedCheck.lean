module

public import EpsNetsAnalysis.Transversals.Remaining.Visibility

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {ℓ : ℕ} [Fintype I] {F : Maps I ℓ} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I ℓ))}

def notices (A : Finset (Node (Clauses I ℓ))) (e : Edge I ℓ) :=
  ∃ j, Sees (graph σ) A (inputs F e j)

omit [Fintype I] in
theorem input_cover (m : MaxInd (graph σ) (A ∪ B)) (e : Edge I ℓ) (j) :
    Sees (graph σ) A (inputs F e j) ∨ Sees (graph σ) B (inputs F e j) := by
  obtain ⟨o,b,v,z⟩ := seen_on_max _ m ((e,(false,false)),j)
  rcases mem_union.mp z with h|h
  · exact Or.inl ⟨o,b,v,h⟩
  · exact Or.inr ⟨o,b,v,h⟩

variable {X Y : Finset I}

def NoCross (A B : Finset (Node (Clauses I ℓ))) (X Y : Finset I) :=
  ∀ e : Edge I ℓ, e.2 ∉ X → F e.1 e.2 ∉ Y → notices σ A e → ¬notices σ B e

omit [Fintype I] in
theorem turn (h : NoCross σ A B X Y) : NoCross σ B A X Y :=
  fun e l r b a => h e l r a b

theorem edge_minor (m : MaxInd (graph σ) (A ∪ B)) (h : NoCross σ A B X Y) :
    (onEdge σ B).card ≤ ℓ*((onLeft σ B \ X).card + X.card + Y.card) := by
  let W := onLeft σ B \ X
  have sub : onEdge σ B ⊆ planeL (ℓ:=ℓ) (W ∪ X) ∪ planeR F Y := by
    intro e t
    by_cases r : F e.1 e.2 ∈ Y
    · exact mem_union_right _ ((right_iff ..).mpr r)
    apply mem_union_left
    rw [left_iff]
    by_cases l : e.2 ∈ X
    · exact mem_union_right _ l
    have z := (input_cover σ m e 0).resolve_left
      (fun p => h e l r ⟨0,p⟩ ⟨2,(mem_filter.mp t).2⟩)
    exact mem_union_left _ (mem_sdiff.mpr ⟨mem_filter.mpr ⟨mem_univ _,z⟩,l⟩)
  have b := (card_le_card sub).trans ((card_union_le ..).trans
    (Nat.add_le_add (left_card (ℓ:=ℓ) _).le (right_card ..)))
  have u := card_union_le W X
  exact b.trans (by
    rw [←mul_add]
    exact Nat.mul_le_mul_left _ (Nat.add_le_add_right u _))

section
variable {F : Table I} (σ : Rotation (tag F)) {A B : Finset (Node (Clauses I))} {t : ℕ}

theorem union_left (m : MaxInd (graph σ) (A ∪ B)) (X : Finset I) :
    Fintype.card I ≤ (onLeft σ A \ X).card + (onLeft σ B \ X).card + X.card := by
  have h : univ ⊆ (onLeft σ A \ X) ∪ (onLeft σ B \ X) ∪ X := by
    intro i _
    by_cases v : i ∈ X
    · exact mem_union_right _ v
    rcases input_cover σ m (0,i) 0 with a|a
    · exact mem_union_left _ (mem_union_left _ (mem_sdiff.mpr
        ⟨mem_filter.mpr ⟨mem_univ _,a⟩,v⟩))
    · exact mem_union_left _ (mem_union_right _ (mem_sdiff.mpr
        ⟨mem_filter.mpr ⟨mem_univ _,a⟩,v⟩))
  rw [← card_univ]
  exact (card_le_card h).trans ((card_union_le ..).trans (Nat.add_le_add_right (card_union_le ..) _))

theorem union_right (m : MaxInd (graph σ) (A ∪ B)) (X : Finset I) :
    Fintype.card I ≤ (onRight σ A \ X).card + (onRight σ B \ X).card + X.card := by
  have h : univ ⊆ (onRight σ A \ X) ∪ (onRight σ B \ X) ∪ X := by
    intro i _
    by_cases v : i ∈ X
    · exact mem_union_right _ v
    have a : Sees (graph σ) A (.inl (true,i)) ∨ Sees (graph σ) B (.inl (true,i)) := by
      have l := input_cover σ m (0,(F 0).symm i) 1
      simpa [inputs,right] using l
    rcases a with a|a
    · exact mem_union_left _ (mem_union_left _ (mem_sdiff.mpr
        ⟨mem_filter.mpr ⟨mem_univ _,a⟩,v⟩))
    · exact mem_union_left _ (mem_union_right _ (mem_sdiff.mpr
        ⟨mem_filter.mpr ⟨mem_univ _,a⟩,v⟩))
  rw [← card_univ]
  exact (card_le_card h).trans ((card_union_le ..).trans (Nat.add_le_add_right (card_union_le ..) _))

theorem minority_right (g : Cross (reverse F) t) (h : NoCross σ A B X Y)
    (a : 24*t ≤ (onLeft σ A \ X).card) : (onRight σ B \ Y).card < t := by
  by_contra! b
  obtain ⟨k,y,u,v⟩ := g _ _ b a
  obtain ⟨L,l⟩ := mem_sdiff.mp v
  obtain ⟨R,r⟩ := mem_sdiff.mp u
  refine h (k,(F k).symm y) l (by simpa) ⟨0,(mem_filter.mp L).2⟩ ⟨1,?_⟩
  simpa [inputs,right] using (mem_filter.mp R).2

theorem minority_left (g : Cross F t) (h : NoCross σ A B X Y)
    (a : 24*t ≤ (onRight σ A \ Y).card) : (onLeft σ B \ X).card < t := by
  by_contra! b
  obtain ⟨k,x,u,v⟩ := g _ _ b a
  obtain ⟨L,l⟩ := mem_sdiff.mp u
  obtain ⟨R,r⟩ := mem_sdiff.mp v
  exact h (k,x) l r ⟨1,(mem_filter.mp R).2⟩ ⟨0,(mem_filter.mp L).2⟩

end

end
end EpsNets3D.Transversals.CheckRows
