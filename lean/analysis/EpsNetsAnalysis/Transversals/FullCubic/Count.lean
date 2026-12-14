module

public import EpsNetsAnalysis.Transversals.FullCubic.Pick

@[expose] public section

namespace EpsNets3D.Transversals.FullCubic
noncomputable section
open scoped Classical
open Finset

open TwoB
variable {p q : CubicPoly} {a b c d e : ℝ} {A : Finset CubicPoly} {Z : Finset ℝ}
  {f g : ℝ → CubicPoly} {r : CubicPoly → ℝ} {n : ℕ}


def jumps (Z : Finset ℝ) (p : ℝ → ℝ) (f : ℝ → CubicPoly) :=
  Z.filter fun t => f (p t) ≠ f t

theorem pieces (h : Highest A r f) (d : Unique A r) (t : A.card ≤ n)
    {p : ℝ → ℝ} (a : ∀ x ∈ Z,p x < x ∧ ∀ z ∈ Z,z < x → z ≤ p x) :
    (jumps Z p f).card ≤ 364*n*invAck n := by
  let S := Z ∪ Z.image p
  have g : DS.Changes S (jumps Z p f) f := by
    refine ⟨fun i m => mem_union_left _ (mem_filter.mp m).1,?_⟩
    intro x b
    obtain ⟨l,e⟩ := mem_filter.mp b
    exact ⟨p x,mem_union_right _ (mem_image_of_mem _ l),(a x l).1,e,
      fun z m => (a x l).2 _ (mem_filter.mp m).1⟩
  have l := (card_le_card (show S.image f ⊆ A from
    image_subset_iff.mpr fun x _ => h.mem x)).trans t
  have o := Upper.level_ok 1 (n:ℝ)
  rw [Nat.ceil_natCast] at o
  have m := (h.three d S).changes g (i:=Upper.level 1 n) (by omega)
  have v : 1 ≤ invAck n := Nat.succ_pos _
  apply m.trans
  apply le_trans (Nat.mul_le_mul_left _ l)
  rw [Upper.level]
  nlinarith

theorem split_tie (h : Highest A r f) (b : Highest A (-r) g) (d : Unique A r)
    (v : TopTie CubicPoly.eval A a) : f a ≠ g a := by
  intro eq
  obtain ⟨p,x,q,y,n,e,t⟩ := v
  have u : (f a).eval a=p.eval a := (t _ (h.mem _)).antisymm (h.top a p x)
  have both (z : CubicPoly) (m : z ∈ A) (o : z.eval a=(f a).eval a) : z=f a := by
    have j := b.priority a z m (by rw [← eq,o])
    rw [← eq,Pi.neg_apply,Pi.neg_apply,neg_le_neg_iff] at j
    exact d z m (f a) (h.mem a) ((h.priority _ _ m o).antisymm j)
  exact n ((both p x u.symm).trans (both q y (e.symm.trans u.symm)).symm)

theorem prior (Z : Finset ℝ) (x : ℝ) :
    ∃ a,a < x ∧ ∀ z ∈ Z,z < x → z ≤ a := by
  let S := Z.filter fun z => z < x
  by_cases h : S.Nonempty
  · obtain ⟨a,b,l⟩ := exists_max_image S id h
    exact ⟨a,(mem_filter.mp b).2,fun z m e => l z (mem_filter.mpr ⟨m,e⟩)⟩
  exact ⟨x-1,by linarith,fun z m e => (h ⟨z,mem_filter.mpr ⟨m,e⟩⟩).elim⟩

end
end EpsNets3D.Transversals.FullCubic
