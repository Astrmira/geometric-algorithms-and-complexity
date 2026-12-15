module

public import EpsNetsAnalysis.Transversals.Pairs.Six

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A : Finset E} {a b x y z : E}

def common (P : Finset E) (a b : E) :=
  (Outside P a b).filter fun x => Missing P x a ∧ Missing P x b

theorem common_sub : common P a b ⊆ P :=
  fun _ t => (outside.mp (mem_filter.mp t).1).1

theorem common_complete (h : Five P) (i : a ∈ P) (j : b ∈ P) (n : a ≠ b) :
    complete P (common P a b) := by
  intro T s t
  refine forced h i j n (s.trans common_sub) t ?_ ?_ (fun x k => (mem_filter.mp (s k)).2)
  · exact fun g => (outside.mp (mem_filter.mp (s g)).1).2.1 rfl
  exact fun g => (outside.mp (mem_filter.mp (s g)).1).2.2 rfl

theorem at_most_five (h : complete P A) (s : A ⊆ P) : A.card ≤ 5 := by
  by_contra! u
  obtain ⟨T,m,c⟩ := exists_subset_card_eq (show 6 ≤ A.card from u)
  exact no_six (m.trans s) c (fun _ f => h _ (f.trans m))

theorem matching (h : complete P A) (i : x ∈ A) (j : y ∈ A) (k : z ∈ A)
    (p : x ≠ y) (q : x ≠ z) (r : y ≠ z) (m : Missing P x y) : Exact P {x,z} :=
  (connected p q r.symm (h _ (insert_subset i (insert_subset j (singleton_subset_iff.mpr k)))
    (card_eq_three.mpr ⟨x,y,z,p,q,r,rfl⟩))).resolve_left m

theorem one_edge (h : complete P A) (s : A ⊆ P) (t : A.card = 5)
    (i : x ∈ A) (j : y ∈ A) (p : x ≠ y) (m : Missing P x y) :
    ∀ a ∈ A, ∀ b ∈ A, a ≠ b → Missing P a b →
      (a = x ∧ b = y) ∨ (a = y ∧ b = x) := by
  have l : A \ {x,y} ⊆ Completions P x y := by
    intro z k
    obtain ⟨u,v⟩ := mem_sdiff.mp k
    simp only [mem_insert,mem_singleton,not_or] at v
    exact completion_iff.mpr ⟨outside.mpr ⟨s u,v⟩,h _
      (insert_subset i (insert_subset j (singleton_subset_iff.mpr u)))
      (card_eq_three.mpr ⟨x,y,z,p,Ne.symm v.1,Ne.symm v.2,rfl⟩)⟩
  have cap : 3 ≤ (Completions P x y).card := by
    have q := card_le_card l
    rw [card_sdiff_of_subset (insert_subset i (singleton_subset_iff.mpr j)),t,card_pair p] at q
    exact q
  intro a k b o ab bad
  by_cases f : a = x
  · subst a
    exact Or.inl ⟨rfl,Classical.byContradiction fun r => bad (matching h i j o p ab (Ne.symm r) m)⟩
  by_cases g : a = y
  · subst a
    exact Or.inr ⟨rfl,Classical.byContradiction fun r => bad (matching h j i o p.symm ab (Ne.symm r) m.symm)⟩
  by_cases w : b = x
  · subst b
    exact (bad.symm (matching h i j k p (Ne.symm f) (Ne.symm g) m)).elim
  by_cases v : b = y
  · subst b
    exact (bad.symm (matching h j i k p.symm (Ne.symm g) (Ne.symm f) m.symm)).elim
  exact (bad (triangle m cap a (l (by simp [k,f,g])) b (l (by simp [o,w,v])) ab)).elim

/-- 直接从十六点、十一点不足出发的三项公共邻域约束。 -/
theorem common_tests (n : P.card = 16) (z : Resists P 11)
    (i : a ∈ P) (j : b ∈ P) (p : a ≠ b) :
    complete P (common P a b) ∧ (common P a b).card ≤ 5 ∧
    ∀ x ∈ common P a b, ∀ y ∈ common P a b, ∀ w ∈ common P a b,
      x ≠ y → x ≠ w → y ≠ w → Missing P x y → Exact P {x,w} := by
  have h := common_complete (five n z) i j p
  exact ⟨h,at_most_five h common_sub,fun _ x _ y _ w => matching h x y w⟩

end
end EpsNets3D.Transversals.Pairs
