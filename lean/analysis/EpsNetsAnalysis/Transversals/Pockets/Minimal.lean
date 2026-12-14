module

public import EpsNetsAnalysis.Transversals.Occurrences.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Pockets
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} {X : Finset I} {T : Finset J}
  {B V W : J → Finset I} {q : J → ℕ} {m : ℕ → ℕ}
  {R Q : ℕ} {x : I} {j k : J}


def Chain (T : Finset J) (V : J → Finset I) : Prop :=
  ∀ j ∈ T,∀ k ∈ T,∀ x ∈ V j,x ∈ V k → V j ⊆ V k ∨ V k ⊆ V j

structure Minimal (T : Finset J) (V : J → Finset I) (q : J → ℕ)
    (W : J → Finset I) : Prop where
  certified : ∀ j ∈ T,∃ k ∈ T,q k=q j ∧ V k=W j
  sub : ∀ j ∈ T,W j ⊆ V j
  least : ∀ j ∈ T,∀ k ∈ T,q k=q j → V k ⊆ V j → (W j).card ≤ (V k).card

/-- 在每条查询的备用格内，挑一个同档、点数最少的备用格。 -/
theorem select (T : Finset J) (V : J → Finset I) (q : J → ℕ) :
    ∃ W,Minimal T V q W := by
  have e (j) (h : j ∈ T) : ∃ U : Finset I,
      (∃ k ∈ T,q k=q j ∧ V k=U) ∧ U ⊆ V j ∧
      ∀ k ∈ T,q k=q j → V k ⊆ V j → U.card ≤ (V k).card := by
    let A := T.filter fun k => q k=q j ∧ V k ⊆ V j
    have a : j ∈ A := mem_filter.mpr ⟨h,rfl,Subset.refl _⟩
    obtain ⟨k,t,b⟩ := exists_min_image A (fun k => (V k).card) ⟨j,a⟩
    obtain ⟨d,u,v⟩ := mem_filter.mp t
    exact ⟨V k,⟨k,d,u,rfl⟩,v,fun l p r s => b l (mem_filter.mpr ⟨p,r,s⟩)⟩
  choose! W a b c using e
  exact ⟨W,a,b,c⟩

theorem Minimal.eq_of_sub (r : Minimal T V q W) (a : j ∈ T) (b : k ∈ T)
    (s : q j=q k) (e : W j ⊆ W k) : W j=W k := by
  obtain ⟨i,h,t,u⟩ := r.certified j a
  apply eq_of_subset_of_card_le e
  rw [←u]
  exact r.least k b i h (t.trans s) (u.subset.trans (e.trans (r.sub k b)))

theorem Minimal.separate (r : Minimal T V q W) (c : Chain T V) (a : j ∈ T)
    (b : k ∈ T) (s : q j=q k) (e : W j≠W k) : Disjoint (W j) (W k) := by
  rw [Finset.disjoint_left]
  intro x t u
  obtain ⟨i,h,_,v⟩ := r.certified j a
  obtain ⟨l,f,_,w⟩ := r.certified k b
  have z := c i h l f x (v.symm ▸ t) (w.symm ▸ u)
  rw [v,w] at z
  exact e (z.elim (r.eq_of_sub a b s) (fun p => (r.eq_of_sub b a s.symm p).symm))

end
end EpsNets3D.Transversals.Pockets
