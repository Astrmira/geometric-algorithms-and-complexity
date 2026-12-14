module

public import EpsNetsAnalysis.Transversals.Remaining.Parity
public import EpsNetsAnalysis.Transversals.Remaining.Conditions

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {F : Table I} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I))}

def onLeft (A : Finset (Node (Clauses I))) :=
  univ.filter fun i : I => Sees (graph σ) A (.inl (false,i))

def onRight (A : Finset (Node (Clauses I))) :=
  univ.filter fun i : I => Sees (graph σ) A (.inl (true,i))

def onEdge (A : Finset (Node (Clauses I))) :=
  univ.filter fun e : Edge I => Sees (graph σ) A (.inr e)

def back (F : Table I) (e : Edge I) : Edge I := (e.1,(F e.1).symm e.2)

def planeL (X : Finset I) : Finset (Edge I) := univ ×ˢ X
def planeR (F : Table I) (Y : Finset I) : Finset (Edge I) :=
  (planeL Y).image (back F)

omit [Fintype I] in
theorem left_iff (X : Finset I) (e : Edge I) : e ∈ planeL X ↔ e.2 ∈ X := by simp [planeL]

omit [Fintype I] in
theorem right_iff (F : Table I) (Y : Finset I) (e : Edge I) :
    e ∈ planeR F Y ↔ F e.1 e.2 ∈ Y := by
  constructor
  · intro m
    obtain ⟨z,u,rfl⟩ := mem_image.mp m
    simpa [back] using (show F z.1 ((F z.1).symm z.2) ∈ Y by
      rw [Equiv.apply_symm_apply]; exact (left_iff _ _).mp u)
  · intro h
    exact mem_image.mpr ⟨(e.1,F e.1 e.2),(left_iff ..).mpr h,by simp [back]⟩

omit [Fintype I] in
theorem left_card (X : Finset I) : (planeL X).card = 72*X.card := by
  simp [planeL]

omit [Fintype I] in
theorem right_card (F : Table I) (Y : Finset I) : (planeR F Y).card ≤ 72*Y.card :=
  card_image_le.trans (left_card _).le

def slots (P : Finset (Edge I)) (j : Fin 3) : Finset (Occ (Clauses I)) :=
  (P ×ˢ (univ : Finset Pattern)).image fun c => (c,j)

omit [Fintype I] in
theorem slot_limit (P : Finset (Edge I)) (j) : (slots P j).card ≤ P.card * 4 := by
  apply card_image_le.trans
  simp [Pattern]

theorem marked_limit (h : Independent (graph σ) A) :
    A.card ≤ Fintype.card (Clauses I) +
      4*(72*(onLeft σ A).card + 72*(onRight σ A).card + (onEdge σ A).card) := by
  let L := planeL (onLeft σ A)
  let R := planeR F (onRight σ A)
  let U := onEdge σ A
  have sub : seenSlots (graph σ) A ⊆ slots L 0 ∪ slots R 1 ∪ slots U 2 := by
    rintro ⟨⟨e,p⟩,j⟩ m
    have v := (mem_filter.mp m).2
    fin_cases j
    · have a : e ∈ L := (left_iff ..).mpr (mem_filter.mpr ⟨mem_univ _,v⟩)
      exact mem_union_left _ (mem_union_left _ (mem_image.mpr
        ⟨(e,p),mem_product.mpr ⟨a,mem_univ _⟩,rfl⟩))
    · have a : e ∈ R := (right_iff ..).mpr (mem_filter.mpr ⟨mem_univ _,v⟩)
      exact mem_union_left _ (mem_union_right _ (mem_image.mpr
        ⟨(e,p),mem_product.mpr ⟨a,mem_univ _⟩,rfl⟩))
    · have a : e ∈ U := mem_filter.mpr ⟨mem_univ _,v⟩
      exact mem_union_right _ (mem_image.mpr ⟨(e,p),mem_product.mpr ⟨a,mem_univ _⟩,rfl⟩)
  have sa := (card_le_card sub).trans ((card_union_le ..).trans
    (Nat.add_le_add_right (card_union_le ..) _))
  have m := count_visible _ h
  have x := slot_limit L 0
  have y := slot_limit R 1
  have z := slot_limit U 2
  have u : L.card = _ := left_card (onLeft σ A)
  have v : R.card ≤ _ := right_card F (onRight σ A)
  unfold U at *
  omega

end
end EpsNets3D.Transversals.CheckRows
