module

public import EpsNetsAnalysis.Transversals.Ordered.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Marked
noncomputable section
open scoped Classical
open Finset Ordered

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R : Finset I} {A : Finset J} {F M : J → Finset I}

-- 成员由 F 判定，正见证必须同时落在指定标记 M 中。
structure Layer (f : I → κ) (M F : J → Finset I) (A : Finset J) (U : Finset I)
    (s l : ℕ) : Prop where
  trace : ∀ i ∈ A, M i ⊆ F i
  large : ∀ i ∈ A,4^s*l ≤ (M i ∩ U).card
  apart : ∀ i ∈ A,∀ j ∈ A,i ≠ j → (F i ∩ F j).card < l
  short : ∀ i ∈ A,∀ j ∈ A,i ≠ j → ¬Alt f U (M i \ F j) (M j \ F i) s

theorem Layer.restrict {B : Finset J} (g : Layer f M F A U s l) (b : B ⊆ A) :
    Layer f M F B U s l :=
  ⟨fun i h => g.trace i (b h),fun i h => g.large i (b h),
    fun i u j v => g.apart i (b u) j (b v),fun i u j v => g.short i (b u) j (b v)⟩

theorem Layer.shows (g : Layer f M F A U s l) : Shows M A U s l :=
  fun i h => (g.large i h).trans (by omega)

theorem Layer.witness (g : Layer f M F A U s l) {i j : J} (u : i ∈ A) (v : j ∈ A)
    (e : i ≠ j) (h : l ≤ (M i ∩ L).card) :
    ∃ x ∈ L, x ∈ M i \ F j ∧ x ∉ M j \ F i := by
  have ha := lt_of_le_of_lt (card_le_card (inter_subset_inter (g.trace i u)
    (Subset.refl _))) (g.apart i u j v e)
  obtain ⟨x,hx,hy,hz⟩ := outside h ha
  exact ⟨x,hx,mem_sdiff.mpr ⟨hy,hz⟩,fun h' => (mem_sdiff.mp h').2 (g.trace i u hy)⟩

theorem Layer.left (g : Layer f M F A U (s+1) l) (w : Window f U L V R)
    (a : Shows M A V (s+1) l) (h : ∀ i ∈ A,l ≤ (M i ∩ L).card) :
    Layer f M F A V s l := by
  refine ⟨g.trace,a.pos,g.apart,?_⟩
  intro i u j v e z
  obtain ⟨x,r,m,n⟩ := g.witness v u e.symm (h j v)
  exact g.short j v i u e.symm (z.prepend w.inner (w.left r) m n (w.low x r))

theorem Layer.right (g : Layer f M F A U (s+1) l) (w : Window f U L V R)
    (a : Shows M A V (s+1) l) (h : ∀ i ∈ A,l ≤ (M i ∩ R).card) :
    Layer f M F A V s l := by
  refine ⟨g.trace,a.pos,g.apart,?_⟩
  intro i u j v e z
  by_cases k : s%2=0
  · obtain ⟨x,r,m,n⟩ := g.witness u v e (h i u)
    exact g.short i u j v e (z.append w.inner (w.right r) (iff_of_true m k)
      (iff_of_false n (by omega)) (fun y t => w.high y t x r))
  obtain ⟨x,r,m,n⟩ := g.witness v u e.symm (h j v)
  exact g.short i u j v e (z.append w.inner (w.right r) (iff_of_false n k)
    (iff_of_true m (by omega)) (fun y t => w.high y t x r))

theorem Layer.zero (g : Layer f M F A U 0 l) (h : 0 < l) : A.card ≤ 1 := by
  apply card_le_one.mpr
  intro i u j v
  by_contra e
  obtain ⟨x,_⟩ := card_pos.mp ((by simpa using h : 0 < 4^0*l).trans_le (g.large i u))
  exact g.short i u j v e ⟨fun _ => x,fun _ _ _ _ => le_rfl,by simp⟩

theorem Layer.last_layer (g : Layer f M F A U (s+1) l)
    (b : Shows M A V (s+1) l) (u : V.card ≤ l) : A.card ≤ 1 := by
  have sub (i) (v : i ∈ A) : V ⊆ F i := by
    have a : l ≤ 4^s*l := Nat.le_mul_of_pos_left _ (by positivity)
    have r := u.trans (a.trans (b.pos i v))
    exact (eq_of_subset_of_card_le inter_subset_right r).symm.subset.trans
      (inter_subset_left.trans (g.trace i v))
  apply card_le_one.mpr
  intro i a j c
  by_contra e
  exact (not_lt.mpr (show l ≤ (F i ∩ F j).card from
    (Nat.le_mul_of_pos_left _ (show 0 < 4^s by positivity)).trans
    ((b.pos i a).trans (card_le_card (inter_subset_inter (g.trace i a) (sub j c))))))
    (g.apart i a j c e)

end
end EpsNets3D.Transversals.Marked
