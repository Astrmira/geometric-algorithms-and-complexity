module

public import EpsNetsAnalysis.Transversals.Halfplane.Triangle

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

theorem radon (d : finrank ℝ H ≤ 2) (m : A.card = 3) (e : q ∉ A) :
    ∃ L ⊆ A, ∃ x ∈ convexHull ℝ (↑(insert q L) : Set H),
      x ∈ convexHull ℝ (↑(A \ L) : Set H) := by
  let Y := insert q A
  let f : Y → H := Subtype.val
  have b : ¬ AffineIndependent ℝ f := by
    intro c
    have h := acard c
    simp [Y,e,m] at h
    omega
  obtain ⟨S,w⟩ := Convex.radon_partition b
  let y : Y := ⟨q,mem_insert_self ..⟩
  have a : ∃ R : Set Y, y ∈ R ∧
      (convexHull ℝ (f '' R) ∩ convexHull ℝ (f '' Rᶜ)).Nonempty := by
    by_cases h : y ∈ S
    · exact ⟨S,h,w⟩
    exact ⟨Sᶜ,h,by rw [compl_compl,Set.inter_comm];exact w⟩
  obtain ⟨R,t,x,u,v⟩ := a
  let L := A.filter (fun i => i ∈ f '' R)
  refine ⟨L,filter_subset ..,x,convexHull_mono ?_ u,convexHull_mono ?_ v⟩
  · rintro _ ⟨i,h,rfl⟩
    rcases mem_insert.mp i.property with g|g
    · exact mem_insert.mpr (Or.inl g)
    exact mem_insert_of_mem (mem_filter.mpr ⟨g,⟨i,h,rfl⟩⟩)
  · rintro _ ⟨i,h,rfl⟩
    refine mem_sdiff.mpr ⟨(mem_insert.mp i.property).resolve_left ?_,?_⟩
    · intro z
      exact h ((show i = y from Subtype.ext z).symm ▸ t)
    intro z
    obtain ⟨j,j',e'⟩ := (mem_filter.mp z).2
    exact h ((show j=i from Subtype.ext e') ▸ j')

theorem replacement (d : finrank ℝ H ≤ 2) (m : A.card = 3) (e : q ∉ A)
    (p : ∀ a ∈ A, ∃ D, Private A a D ∧ q ∈ inside D) (n : q ∉ convexHull ℝ (A:Set H)) :
    ∃ u ∈ A, u ∈ convexHull ℝ (↑(insert q (A.erase u)):Set H) := by
  obtain ⟨L,s,x,u,v⟩ := radon d m e
  have r : L.Nonempty := by
    by_contra! h
    have f : x=q := by simpa [h] using u
    exact n (f ▸ convexHull_mono (show (↑(A \ L):Set H) ⊆ A from sdiff_subset) v)
  have t : (A \ L).Nonempty := by
    by_contra! h
    simp [h] at v
  have c := card_sdiff_add_card_eq_card s
  have z : 2 ≤ L.card := by
    by_contra! k
    obtain ⟨i,rfl⟩ := card_eq_one.mp (by have := card_pos.mpr r;omega : L.card = 1)
    obtain ⟨D,w,b⟩ := p i (s (mem_singleton_self _))
    have g : x ∈ inside D := convexHull_min (show ↑(insert q ({i}:Finset H)) ⊆ inside D from
      by intro z l; simp at l; rcases l with rfl|rfl; exact b; exact w.1) (cv D) u
    obtain ⟨j,h,f⟩ := lifted v g
    exact (mem_sdiff.mp h).2 (mem_singleton.mpr (w.2 j (mem_sdiff.mp h).1 f))
  obtain ⟨a,g⟩ := card_eq_one.mp (by have := card_pos.mpr t;omega : (A \ L).card = 1)
  obtain ⟨h,o⟩ := mem_sdiff.mp (show a ∈ A \ L by rw [g];simp)
  have eq : x = a := by simpa [g] using v
  subst x
  have b : L ⊆ A.erase a := fun i p => mem_erase.mpr ⟨by rintro rfl;exact o p,s p⟩
  exact ⟨a,h,convexHull_mono (show (↑(insert q L):Set H) ⊆ ↑(insert q (A.erase a)) from
    insert_subset_insert q b) u⟩

end
end EpsNets3D.Transversals.Flat
