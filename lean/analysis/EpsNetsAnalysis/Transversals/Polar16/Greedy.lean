module

public import EpsNetsAnalysis.Transversals.Embedding16.Encode
public import EpsNetsAnalysis.Transversals.Shared.Limit
public import Mathlib.Combinatorics.Pigeonhole

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


theorem maximal [Fintype X] (R : X → X → Prop) (h : ∀ x y,R x y → R y x)
    (l : ∀ x, ¬ R x x) :
    ∃ S : Finset X,(∀ x ∈ S,∀ y ∈ S,x ≠ y → R x y) ∧ ∀ x,∃ y ∈ S,¬R x y := by
  let Good (S : Finset X) := ∀ x ∈ S,∀ y ∈ S,x ≠ y → R x y
  let D := univ.filter Good
  have p : D.Nonempty := ⟨∅,mem_filter.mpr ⟨mem_univ _,by simp [Good]⟩⟩
  obtain ⟨S,g,c⟩ := exists_max_image D card p
  have b := (mem_filter.mp g).2
  refine ⟨S,b,?_⟩
  intro x
  by_contra! u
  have e : x ∉ S := fun m => l x (u x m)
  have z : Good (insert x S) := by
    intro i a j d ij
    rcases mem_insert.mp a with ia|ia <;> rcases mem_insert.mp d with jd|jd
    · exact (ij (ia.trans jd.symm)).elim
    · rw [ia];exact u _ jd
    · rw [jd];exact h _ _ (u _ ia)
    exact b _ ia _ jd ij
  have r := c _ (mem_filter.mpr ⟨mem_univ _,z⟩)
  rw [card_insert_of_notMem e] at r
  omega

theorem take [Fintype X] [Fintype W] (S : Finset X)
    (p : Fintype.card W ≤ S.card) : ∃ f : W ↪ X,∀ w,f w ∈ S := by
  obtain ⟨f⟩ : Nonempty (W ↪ ↥S) := Function.Embedding.nonempty_of_card_le
    (by rw [Fintype.card_coe];exact p)
  exact ⟨⟨fun x => (f x).val,Subtype.val_injective.comp f.injective⟩,fun x => (f x).property⟩

theorem many_copies [Fintype W] [Fintype X] [Fintype Y]
    (f : X → Y) (p : Fintype.card Y * Fintype.card W ≤ Fintype.card X)
    [Nonempty X] : ∃ g : W ↪ X,∀ v w,f (g v)=f (g w) := by
  let _ := Nonempty.map f (inferInstance : Nonempty X)
  obtain ⟨y,h⟩ := Fintype.exists_le_card_fiber_of_mul_le_card f p
  obtain ⟨g,c⟩ := take _ h
  exact ⟨g,fun v w => (mem_filter.mp (c v)).2.trans (mem_filter.mp (c w)).2.symm⟩

end
end EpsNets3D.Transversals.Polar16
