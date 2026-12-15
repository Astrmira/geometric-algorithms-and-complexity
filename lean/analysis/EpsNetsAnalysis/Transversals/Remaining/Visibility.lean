module

public import EpsNetsAnalysis.Transversals.Remaining.Parity
public import EpsNetsAnalysis.Transversals.Remaining.Conditions

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {ℓ : ℕ} [Fintype I] {F : Maps I ℓ} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I ℓ))}

def onLeft (A : Finset (Node (Clauses I ℓ))) :=
  univ.filter fun i : I => Sees (graph σ) A (.inl (false,i))

def onRight (A : Finset (Node (Clauses I ℓ))) :=
  univ.filter fun i : I => Sees (graph σ) A (.inl (true,i))

def onEdge (A : Finset (Node (Clauses I ℓ))) :=
  univ.filter fun e : Edge I ℓ => Sees (graph σ) A (.inr e)

def back (F : Maps I ℓ) (e : Edge I ℓ) : Edge I ℓ := (e.1,(F e.1).symm e.2)

def planeL (X : Finset I) : Finset (Edge I ℓ) := univ ×ˢ X
def planeR (F : Maps I ℓ) (Y : Finset I) : Finset (Edge I ℓ) :=
  (planeL Y).image (back F)

omit [Fintype I] in
theorem left_iff (X : Finset I) (e : Edge I ℓ) : e ∈ planeL X ↔ e.2 ∈ X := by simp [planeL]

omit [Fintype I] in
theorem right_iff (F : Maps I ℓ) (Y : Finset I) (e : Edge I ℓ) :
    e ∈ planeR F Y ↔ F e.1 e.2 ∈ Y := by
  constructor
  · intro m
    obtain ⟨z,u,rfl⟩ := mem_image.mp m
    simpa [back] using (show F z.1 ((F z.1).symm z.2) ∈ Y by
      rw [Equiv.apply_symm_apply]; exact (left_iff _ _).mp u)
  · intro h
    exact mem_image.mpr ⟨(e.1,F e.1 e.2),(left_iff ..).mpr h,by simp [back]⟩

omit [Fintype I] in
theorem left_card (X : Finset I) : (planeL (ℓ:=ℓ) X).card = ℓ*X.card := by
  simp [planeL]

omit [Fintype I] in
theorem right_card (F : Maps I ℓ) (Y : Finset I) : (planeR F Y).card ≤ ℓ*Y.card :=
  card_image_le.trans (left_card (ℓ:=ℓ) _).le

def slots (P : Finset (Edge I ℓ)) (j : Fin 3) : Finset (Occ (Clauses I ℓ)) :=
  (P ×ˢ (univ : Finset Pattern)).image fun c => (c,j)

omit [Fintype I] in
theorem slot_limit (P : Finset (Edge I ℓ)) (j) : (slots P j).card ≤ P.card * 4 := by
  apply card_image_le.trans
  simp [Pattern]

theorem marked_limit (h : Independent (graph σ) A) :
    A.card ≤ Fintype.card (Clauses I ℓ) +
      4*(ℓ*(onLeft σ A).card + ℓ*(onRight σ A).card + (onEdge σ A).card) := by
  let L := planeL (ℓ:=ℓ) (onLeft σ A)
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
  have u : L.card = _ := left_card (ℓ:=ℓ) (onLeft σ A)
  have v : R.card ≤ _ := right_card F (onRight σ A)
  unfold U at *
  omega

end
end EpsNets3D.Transversals.CheckRows
