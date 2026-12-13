module

public import EpsNetsAnalysis.Transversals.Halfplane.Fan
public import EpsNetsAnalysis.Transversals.Halfplane.Cuts

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

theorem acard {f : I → H} [Fintype I] (i : AffineIndependent ℝ f) :
    Fintype.card I ≤ finrank ℝ H+1 := by
  rcases Nat.eq_zero_or_pos (Fintype.card I) with h|h
  · omega
  have e := i.finrank_vectorSpan (n:=Fintype.card I-1) (by omega)
  have b := Submodule.finrank_le (vectorSpan ℝ (Set.range f))
  omega

theorem triangle (d : finrank ℝ H ≤ 2) (r : x ∈ convexHull ℝ (A:Set H)) :
    ∃ T ⊆ A, T.card ≤ 3 ∧ x ∈ convexHull ℝ (T:Set H) := by
  rw [convexHull_eq_union] at r
  obtain ⟨T,a⟩ := Set.mem_iUnion.mp r
  obtain ⟨e,b⟩ := Set.mem_iUnion.mp a
  obtain ⟨j,g⟩ := Set.mem_iUnion.mp b
  have h := acard j
  rw [Fintype.card_coe] at h
  exact ⟨T,e,by omega,g⟩

omit [FiniteDimensional ℝ H] in
theorem Stab.essential (g : Stab F A)
    (m : ∀ T ⊆ A, Stab F T → A.card ≤ T.card) :
    ∀ a ∈ A, ∃ j, Private A a (F j) := by
  intro a h
  have n : ¬ Stab F (A.erase a) := fun b =>
    (card_erase_lt_of_mem h).not_ge (m _ (erase_subset ..) b)
  unfold Stab at n
  push Not at n
  obtain ⟨j,z⟩ := n
  have t : ∀ u ∈ A, u ∈ inside (F j) → u = a :=
    fun u w o => by by_contra b;exact z u (mem_erase.mpr ⟨b,w⟩) o
  obtain ⟨v,b,c⟩ := g j
  exact ⟨j,(t v b c) ▸ c,t⟩

omit [FiniteDimensional ℝ H] in
theorem not_vertex (a : 2 ≤ A.card) (f : A → J)
    (u : ∀ i, Private A i.val (F (f i))) (g : ∀ i, q ∈ inside (F (f i))) : q ∉ A := by
  intro h
  have l : A ⊆ {q} := by
    intro i v
    exact mem_singleton.mpr ((u ⟨i,v⟩).2 _ h (g _)).symm
  have := card_le_card l
  rw [card_singleton] at this
  omega

omit [FiniteDimensional ℝ H] in
theorem cshrink (s : A ⊆ P) (a : u ∈ A) (h : Private A u D)
    (b : q ∈ convexHull ℝ (A:Set H)) (e : q ∉ A) :
    (cls P (insert q (A.erase u))).card < (cls P A).card := by
  apply card_lt_card
  refine ⟨cmon ?_,fun t => h.omitted b (fun n => e (n.symm ▸ a))
    (mem_filter.mp (t (cls_ext (s a) a))).2⟩
  intro v o
  rcases mem_insert.mp o with rfl|w
  · exact b
  exact subset_convexHull ℝ _ (mem_of_mem_erase w)

theorem minimal_triangle (d : finrank ℝ H ≤ 2) (p : x ∈ convexHull ℝ (P:Set H)) :
    ∃ A ⊆ P, A.card ≤ 3 ∧ x ∈ convexHull ℝ (A:Set H) ∧
      ∀ B ⊆ P, x ∈ convexHull ℝ (B:Set H) → (cls P A).card ≤ (cls P B).card := by
  let U := P.powerset.filter fun (T : Finset H) => x ∈ convexHull ℝ (T:Set H)
  obtain ⟨A,v,m⟩ := exists_min_image U (fun T => (cls P T).card)
    ⟨P,mem_filter.mpr ⟨mem_powerset.mpr (Subset.refl _),p⟩⟩
  obtain ⟨e,r⟩ := mem_filter.mp v
  obtain ⟨T,t,a,b⟩ := triangle d r
  refine ⟨T,t.trans (mem_powerset.mp e),a,b,fun B w g =>
    (card_le_card (cmon (A:=T) (B:=A) ?_)).trans (m B (mem_filter.mpr ⟨mem_powerset.mpr w,g⟩))⟩
  exact fun _ o => subset_convexHull ℝ _ (t o)

end
end EpsNets3D.Transversals.Flat
