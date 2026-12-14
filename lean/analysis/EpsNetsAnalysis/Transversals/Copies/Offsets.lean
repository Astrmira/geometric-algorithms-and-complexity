module

public import EpsNetsAnalysis.Transversals.Copies.Forbid

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable (A : Rail I) {a b p q D : ℝ}


theorem differences (T : Finset ℝ) (s : Finset J) :
    ∃ f : J → ℝ,(∀ j ∈ s,|f j| < 1) ∧ ∀ i ∈ s,∀ j ∈ s,i ≠ j → f i-f j ∉ T := by
  induction s using Finset.induction_on with
  | empty => exact ⟨0,by simp⟩
  | insert i s m h =>
    obtain ⟨f,g,k⟩ := h
    let B := s.biUnion fun j => T.image (fun t => t+f j) ∪ T.image (fun t => f j-t)
    obtain ⟨r,h,no⟩ := (Set.Ioo_infinite (show (-1:ℝ) < 1 by norm_num)).exists_notMem_finset B
    have e (l) (v : l ∈ s) : l ≠ i := fun w => m (w ▸ v)
    refine ⟨Function.update f i r,?_,?_⟩
    · intro l v
      rcases mem_insert.mp v with rfl|v
      · rw [Function.update_self]
        exact abs_lt.mpr h
      rw [Function.update_of_ne (e l v)]
      exact g l v
    intro l v' j w' d
    rcases mem_insert.mp v' with rfl|v <;> rcases mem_insert.mp w' with rfl|w
    · exact (d rfl).elim
    · rw [Function.update_self,Function.update_of_ne (e j w)]
      exact fun t => no (mem_biUnion.mpr
        ⟨j,w,mem_union_left _ (mem_image.mpr ⟨_,t,sub_add_cancel _ _⟩)⟩)
    · rw [Function.update_self,Function.update_of_ne (e l v)]
      exact fun t => no (mem_biUnion.mpr
        ⟨l,v,mem_union_right _ (mem_image.mpr ⟨_,t,sub_sub_cancel _ _⟩)⟩)
    rw [Function.update_of_ne (e l v),Function.update_of_ne (e j w)]
    exact k _ v _ w d

def Mixed (a : J → ℝ) (p : J → ℝ) :=
  ∀ (i j : J),i ≠ j → ∀ (s u : Finset I),s.Nonempty → u.Nonempty → s.card+u.card=6 →
    ∀ x : V,A.v x ≠ 0 → (∀ l ∈ s,shifted A (a i) (p i) l x=0) →
      (∀ l ∈ u,shifted A (a j) (p j) l x=0) → False

theorem offsets [Fintype J] {a : J → ℝ} (d : Function.Injective a) :
    ∃ p : J → ℝ,(∀ j,|p j| < 1) ∧ Mixed A a p := by
  let L := J × J × Finset I × Finset I
  let B (l : L) := Conflict A (a l.1) (a l.2.1) l.2.2.1 l.2.2.2
  have z (l : L) : ∃ r,(∃ t,B l t) → B l r := by
    by_cases h : ∃ t,B l t
    · exact ⟨h.choose,fun _ => h.choose_spec⟩
    exact ⟨0,fun e => (h e).elim⟩
  choose r q using z
  obtain ⟨p,g,h⟩ := differences (univ.image r) (univ : Finset J)
  refine ⟨p,fun i => g i (mem_univ i),?_⟩
  intro i j t s u e f n x v y w
  have b := conflict_of_zero A v y w
  let l : L := (i,j,s,u)
  have o := q l ⟨_,b⟩
  exact h i (mem_univ i) j (mem_univ j) t
    (mem_image.mpr ⟨l,mem_univ _,unique_conflict A (d.ne t) e f n o b⟩)

end
end EpsNets3D.Transversals.Copies
