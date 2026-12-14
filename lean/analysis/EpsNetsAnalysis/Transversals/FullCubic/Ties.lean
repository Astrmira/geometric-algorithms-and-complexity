module

public import EpsNetsAnalysis.Transversals.FullCubic.Count

@[expose] public section

namespace EpsNets3D.Transversals.FullCubic
noncomputable section
open scoped Classical
open Finset

open TwoB
variable {p q : CubicPoly} {a b c d e : ℝ} {A : Finset CubicPoly} {Z : Finset ℝ}
  {f g : ℝ → CubicPoly} {r : CubicPoly → ℝ} {n : ℕ}


/-- 对每个并列横标，向左找一个见证点，两套相反的平局规则至少有一套发生变化。 -/
theorem detect (h : Highest A r f) (b : Highest A (-r) g) (d : Unique A r)
    (t : ∀ a ∈ Z,TopTie CubicPoly.eval A a) :
    ∃ p : ℝ → ℝ,(∀ x ∈ Z,p x < x ∧ ∀ z ∈ Z,z < x → z ≤ p x) ∧
      Z ⊆ jumps Z p f ∪ jumps Z p g := by
  have a (x) : ∃ y,x ∈ Z → (y < x ∧ ∀ z ∈ Z,z < x → z ≤ y) ∧
      (f y ≠ f x ∨ g y ≠ g x) := by
    by_cases u : x ∈ Z
    · obtain ⟨l,v,q⟩ := prior Z x
      obtain ⟨y,⟨m,w⟩,o⟩ := separate v (split_tie h b d (t x u))
      refine ⟨y,fun _ => ⟨⟨w,fun z c k => (q z c k).trans m.le⟩,?_⟩⟩
      by_contra! e
      have k := h.top y (g x) (b.mem _)
      have j := b.top y (f x) (h.mem _)
      rw [e.1] at k
      rw [e.2] at j
      exact o (j.antisymm k)
    exact ⟨0,fun p => (u p).elim⟩
  choose p a using a
  refine ⟨p,fun x e => (a x e).1,fun x e => ?_⟩
  exact mem_union.mpr (((a x e).2).imp (fun k => mem_filter.mpr ⟨e,k⟩)
    (fun k => mem_filter.mpr ⟨e,k⟩))

theorem all_ties (s : A.card ≤ n) (t : ∀ a ∈ Z,TopTie CubicPoly.eval A a) :
    Z.card ≤ 728*n*invAck n := by
  by_cases h : A.Nonempty
  · obtain ⟨r,d⟩ := order A
    obtain ⟨f,b⟩ := highest h r
    obtain ⟨g,w⟩ := highest h (-r)
    obtain ⟨p,e,m⟩ := detect b w d t
    have D : Unique A (-r) := fun i u j v y => d i u j v (neg_injective y)
    have q := (card_le_card m).trans (card_union_le _ _)
    linarith only [q,pieces b d s e,pieces w D s e]
  have z : Z=∅ := eq_empty_iff_forall_notMem.mpr fun a p => by
    obtain ⟨i,e,_⟩ := t a p
    exact h ⟨i,e⟩
  simp [z]

/-- 包括非横截相遇和任意多重并列，横标集合本身是有限的。 -/
theorem finite_ties (A : Finset CubicPoly) :
    ∃ Z : Finset ℝ,(∀ a,a ∈ Z ↔ TopTie CubicPoly.eval A a) ∧
      Z.card ≤ 728*A.card*invAck A.card := by
  let S := {a | TopTie CubicPoly.eval A a}
  have b : S.Finite := by
    by_contra h
    obtain ⟨Z,t,d⟩ := Set.Infinite.exists_subset_card_eq (show S.Infinite from h)
      (728*A.card*invAck A.card+1)
    have y := all_ties (le_refl A.card) (Z:=Z) (fun a e => t e)
    omega
  refine ⟨b.toFinset,fun _ => b.mem_toFinset,all_ties le_rfl ?_⟩
  exact fun x m => b.mem_toFinset.mp m

end
end EpsNets3D.Transversals.FullCubic
