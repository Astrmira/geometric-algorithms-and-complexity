module

public import EpsNetsAnalysis.Transversals.Remaining.Fresh

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {ℓ : ℕ} [Fintype I] {F : Maps I ℓ} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I ℓ))}
variable {q r : ℕ}

omit [Fintype I] in
theorem grow_inj (f : Edge I ℓ → I) {S : Finset (Edge I ℓ)} (h : Set.InjOn f (S : Set _))
    {e : Edge I ℓ} (a : f e ∉ S.image f) : Set.InjOn f (↑(insert e S) : Set _) := by
  intro i u j w b
  rcases mem_insert.mp u with rfl|x <;> rcases mem_insert.mp w with rfl|y
  · rfl
  · exact (a (mem_image.mpr ⟨j,y,b.symm⟩)).elim
  · exact (a (mem_image.mpr ⟨i,x,b⟩)).elim
  · exact h x y b

def dest (F : Maps I ℓ) (e : Edge I ℓ) := F e.1 e.2
def endpoints (F : Maps I ℓ) (w : Fin r → Edge I ℓ) (p : Fin r × Bool) : Master I :=
  if p.2 then right F (w p.1) else left (w p.1)

structure Partners (A B : Finset (Node (Clauses I ℓ))) (S : Finset (Edge I ℓ)) : Prop where
  first : Set.InjOn Prod.snd (S : Set (Edge I ℓ))
  last : Set.InjOn (dest F) (S : Set (Edge I ℓ))
  both : ∀ e ∈ S, notices σ A e ∧ notices σ B e

theorem matching_of_fresh (bound : ℕ)
    (new : ∀ {X Y : Finset I}, X.card < bound → Y.card < bound →
      ∃ e : Edge I ℓ, e.2 ∉ X ∧ F e.1 e.2 ∉ Y ∧ notices σ A e ∧ notices σ B e) :
    ∃ S, Partners σ A B S ∧ bound ≤ S.card := by
  let U := univ.filter (Partners σ A B)
  have ne : U.Nonempty := by
    refine ⟨∅,mem_filter.mpr ⟨mem_univ _,?_,?_,?_⟩⟩ <;> simp [Set.InjOn]
  obtain ⟨S,u,maxi⟩ := exists_max_image U card ne
  have good := (mem_filter.mp u).2
  refine ⟨S,good,?_⟩
  by_contra! small
  have l : (S.image Prod.snd).card < bound := lt_of_le_of_lt card_image_le small
  have t : (S.image (dest F)).card < bound := lt_of_le_of_lt card_image_le small
  obtain ⟨e,a,b,x,y⟩ := new l t
  have ins : insert e S ∈ U := by
    refine mem_filter.mpr ⟨mem_univ _,grow_inj _ good.first a,grow_inj _ good.last b,?_⟩
    intro i z
    rcases mem_insert.mp z with rfl|h
    · exact ⟨x,y⟩
    · exact good.both _ h
  have z := maxi _ ins
  have out : e ∉ S := fun h => a (mem_image_of_mem _ h)
  rw [card_insert_of_notMem out] at z
  omega

omit [Fintype I] in
theorem enumerate_edges {S : Finset (Edge I ℓ)} (h : Partners σ A B S) :
    ∃ r, S.card = r ∧ ∃ w : Fin r → Edge I ℓ, Function.Injective (endpoints F w) ∧
      ∀ i, notices σ A (w i) ∧ notices σ B (w i) := by
  let e := (Fintype.equivFin S).symm
  let w := fun i => (e i).val
  refine ⟨_,(Fintype.card_coe S).symm,w,?_,fun i => h.both _ (e i).property⟩
  rintro ⟨i,(_|_)⟩ ⟨j,(_|_)⟩ eq <;> simp [endpoints,left,right] at eq ⊢
  · exact e.injective (Subtype.ext (h.first (e i).property (e j).property eq))
  · exact e.injective (Subtype.ext (h.last (e i).property (e j).property eq))

section
variable {F : Table I} (σ : Rotation (tag F)) {A B : Finset (Node (Clauses I))}

theorem matching (n : Fintype.card I = 200*q)
    (g : Cross F (4*q)) (v : Cross (reverse F) (4*q))
    (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B)
    (ab : A.card ≤ B.card+1) (ba : B.card ≤ A.card+1) :
    ∃ S, Partners σ A B S ∧ 3*q ≤ S.card :=
  matching_of_fresh σ _ (fun l t => fresh σ n g v m d ab ba l t)

end
end
end EpsNets3D.Transversals.CheckRows
