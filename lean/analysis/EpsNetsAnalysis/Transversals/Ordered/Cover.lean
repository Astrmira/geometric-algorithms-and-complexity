module

public import EpsNetsAnalysis.Transversals.Ordered.Group

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


variable {C : Type} [Fintype I] [Fintype J] [DecidableEq J] [DecidableEq C]
    {tag : J → C} {ord : C → I → κ} {U : C → Finset I} {M : ℕ}

theorem Pieces.count (g : Pieces F tag ord U s M) (a : 0 < l)
    (p0 : Fintype.card I ≤ 2^p ∨ Fintype.card J ≤ 2^p)
    (h : Apart F A l) (v : ∀ j,4^s*l ≤ (F j).card) :
    A.card*l ≤ price s p * (M*Fintype.card I) := by
  let Z := A.image tag
  have y : ∑ c ∈ Z,(U c).card ≤ M*Fintype.card I := by
    apply occurrences
    intro i
    obtain ⟨W,b,e⟩ := g.bound i
    refine (card_le_card ?_).trans b
    intro c m
    obtain ⟨k,l⟩ := mem_filter.mp m
    obtain ⟨j,_,rfl⟩ := mem_image.mp k
    exact e j l
  have z (c) : (A.filter fun j => tag j=c).card*l ≤ price s p * (U c).card := by
    apply packing (f:=ord c) (F:=F) a
    · constructor
      · intro j u
        obtain ⟨_,rfl⟩ := mem_filter.mp u
        rw [inter_eq_left.mpr (g.sub _)]
        exact v j
      · exact fun i u j w => h i (mem_filter.mp u).1 j (mem_filter.mp w).1
      intro i u j w _
      obtain ⟨_,rfl⟩ := mem_filter.mp u
      exact g.short i j (mem_filter.mp w).2.symm
    rcases p0 with b|b
    · exact .inl ((card_le_univ _).trans (b.trans (Nat.le_mul_of_pos_right _ a)))
    exact .inr ((card_le_univ _).trans b)
  have e : A.card = ∑ c ∈ Z,(A.filter fun j => tag j=c).card :=
    card_eq_sum_card_fiberwise (f:=tag) (fun _ h => mem_image_of_mem _ h)
  rw [e,sum_mul]
  apply (sum_le_sum (fun i _ => z i)).trans
  rw [←mul_sum]
  exact Nat.mul_le_mul_left _ y

theorem representatives (g : Pieces F tag ord U s M) (a : 0 < l)
    (p0 : Fintype.card I ≤ 2^p ∨ Fintype.card J ≤ 2^p)
    (v : ∀ j,4^(s+1)*l ≤ (F j).card) :
    ∃ (B : Finset J) (T : J → Finset I),B.card*l ≤ price (s+1) p * (M*Fintype.card I) ∧
      (∀ i,(T i).card=4^(s+1)*l) ∧ ∀ j,∃ i ∈ B,l ≤ (T i ∩ F j).card := by
  choose T c h using fun i => start (ord (tag i)) (v i)
  have b : Pieces T tag (fun j => rank (ord j)) U (s+1) M := by
    refine ⟨fun j => (h j).sub.trans (g.sub j),?_,g.bound⟩
    intro i j t u
    have l := h j
    rw [←t] at l
    exact g.short i j t (u.start (h i) l)
  obtain ⟨B,w,y⟩ := maximal (F:=T) (l:=l) fun i => (c i).symm ▸
    (Nat.le_mul_of_pos_left l (show 0 < 4^(s+1) by positivity))
  refine ⟨B,T,b.count a p0 w (fun i => (c i).ge),c,fun j => ?_⟩
  obtain ⟨i,z,v⟩ := y j
  exact ⟨i,z,v.trans (card_le_card (inter_subset_inter (Subset.refl _) (h j).sub))⟩

end
end EpsNets3D.Transversals.Ordered
