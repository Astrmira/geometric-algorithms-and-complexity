module

public import EpsNetsAnalysis.Transversals.Variance.Budget

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

variable [FiniteDimensional ℝ H] {I : Type} {S T D L R : Finset I} {f : I → H} {b : ℕ}

def Collection (P : Finset H) (f : I → H) (S : Finset I) (A : Finset (Finset I)) : Prop :=
  (∀ T ∈ A, T ⊆ S ∧ Edge P f T) ∧
  ∀ T ∈ A, ∀ U ∈ A, T ≠ U → Disjoint T U

omit [FiniteDimensional ℝ H] in
theorem Edge.some (h : Edge P f T) : T.Nonempty := by
  obtain ⟨_,_,_,_,w,z,_,m,_,_⟩ := h
  obtain ⟨x,hx,_⟩ := m.some
  obtain ⟨i,g,_⟩ := mem_image.mp hx
  exact ⟨i,g⟩

omit [FiniteDimensional ℝ H] in
theorem maximal (P : Finset H) (f : I → H) (S : Finset I) :
    ∃ A : Finset (Finset I), Collection P f S A ∧
      ∀ T ⊆ S, Edge P f T → (T ∩ A.biUnion id).Nonempty := by
  let F := S.powerset.powerset.filter (Collection P f S)
  have h : F.Nonempty := ⟨∅,by simp [F,Collection]⟩
  obtain ⟨A,a,g⟩ := exists_max_image F card h
  obtain ⟨u,m⟩ := mem_filter.mp a
  refine ⟨A,m,fun T t e => ?_⟩
  by_contra n
  have d : ∀ U ∈ A, Disjoint T U := by
    intro U b
    exact disjoint_left.mpr fun i hi hj =>
      n ⟨i,mem_inter.mpr ⟨hi,mem_biUnion.mpr ⟨U,b,hj⟩⟩⟩
  have nt : T ∉ A := by
    intro ht
    obtain ⟨i,hi⟩ := e.some
    exact disjoint_left.mp (d T ht) hi hi
  have r : insert T A ∈ F := by
    refine mem_filter.mpr ⟨mem_powerset.mpr
      (insert_subset (mem_powerset.mpr t) (mem_powerset.mp u)),?_,?_⟩
    · intro U b
      rcases mem_insert.mp b with rfl|p
      · exact ⟨t,e⟩
      · exact m.1 U p
    · intro X x Y y k
      rcases mem_insert.mp x with hx|hx <;> rcases mem_insert.mp y with hy|hy
      · exact (k (hx.trans hy.symm)).elim
      · subst X
        exact d Y hy
      · subst Y
        exact (d X hx).symm
      · exact m.2 X hx Y hy k
  have l := g _ r
  rw [card_insert_of_notMem nt] at l
  omega

theorem packing (hp : P.Nonempty) (h : ¬ Fits P f L R b) :
    ∃ A : Finset (Finset I), Collection P f (L ∪ R) A ∧
      b + 1 ≤ A.card * (Module.finrank ℝ H + 1) := by
  obtain ⟨A,a,t⟩ := maximal P f (L ∪ R)
  refine ⟨A,a,?_⟩
  by_contra! k
  have s : (A.biUnion id).card ≤ b :=
    (card_biUnion_le_card_mul A id _ (fun _ u => (a.1 _ u).2.1)).trans
      (Nat.le_of_lt_succ k)
  exact h ((budget_iff hp).mpr ⟨A.biUnion id,
    ⟨biUnion_subset.mpr (fun _ u => (a.1 _ u).1),
      (card_le_card inter_subset_right).trans s,(card_le_card inter_subset_right).trans s⟩,t⟩)

abbrev Space := EuclideanSpace ℝ (Fin 3)

theorem four_packing {Q : Finset Space} {g : I → Space} (hp : Q.Nonempty)
    (h : ¬ Fits Q g L R b) :
    ∃ A : Finset (Finset I), Collection Q g (L ∪ R) A ∧
      b + 1 ≤ A.card * 4 ∧ (∀ T ∈ A, T.card ≤ 4 ∧ ∃ U ⊆ Q,
       U.card + T.card ≤ 5 ∧ Obstruction U (T.image g)) := by
  obtain ⟨A,a,k⟩ := packing hp h
  refine ⟨A,a,by simpa [Space] using k,?_⟩
  intro T t
  have d : @image I Space (fun x y => Classical.propDecidable (x = y)) g T = T.image g :=
    congrArg (fun e => @image I Space e g T) (Subsingleton.elim _ _)
  have k := (a.1 T t).2
  unfold Edge at k
  rw [d] at k
  simpa [Space] using k

end
end EpsNets3D.Transversals.Variance
