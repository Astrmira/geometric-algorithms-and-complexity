module

public import EpsNetsAnalysis.Transversals.Rows.Ends

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def suffix (F : I → X → Prop) (lo : I → ℕ) (y : X → ℕ) (i : I) (x : X) :=
  F i x ∧ lo i ≤ y x

variable [Fintype X]

theorem Intervals.sweep (h : Intervals F f) (lo : I → ℕ) (y : X → ℕ)
    (z : 0 < s) (d : ∀ i ∈ S,0 ≤ w i) :
    ∃ U,Covers S (suffix F lo y) w s U ∧ s*U.card ≤ 2*∑ i ∈ S,w i := by
  induction S using Finset.strongInductionOn with
  | _ S ih =>
    let G := suffix F lo y
    let H := univ.filter fun x => s ≤ depth S G w x
    have m (x) (v : s ≤ depth S G w x) : x ∈ H := mem_filter.mpr ⟨mem_univ _,v⟩
    rcases H.eq_empty_or_nonempty with r|n
    · refine ⟨∅,⟨empty_subset _,fun x v => False.elim (notMem_empty _ (r ▸ m x v))⟩,?_⟩
      simp only [card_empty,Nat.cast_zero,mul_zero]
      exact mul_nonneg (by norm_num) (sum_nonneg d)
    obtain ⟨x,a,b⟩ := exists_min_image H y n
    let W := S.filter fun i => G i x
    have sub : W ⊆ S := filter_subset _ _
    have u : s ≤ ∑ i ∈ W,w i := (show s ≤ depth S G w x from (mem_filter.mp a).2).trans_eq
      (depth_filter S G w x)
    have q : S \ W ⊂ S := by
      refine ⟨sdiff_subset,fun g => ?_⟩
      obtain ⟨i,t,v⟩ := meet z (show s ≤ depth S G w x from (mem_filter.mp a).2)
      exact (mem_sdiff.mp (g t)).2 (mem_filter.mpr ⟨t,v⟩)
    obtain ⟨V,p,c⟩ := ih _ q (fun _ e => d _ (mem_sdiff.mp e).1)
    obtain ⟨Y,j,k,t⟩ := h.ends W
    refine ⟨V ∪ Y,⟨union_subset (p.1.trans sdiff_subset) (j.trans sub),?_⟩,?_⟩
    · intro r v
      have l := b r (m r v)
      by_cases e : ∃ i ∈ W,F i r
      · have w : ∀ i ∈ W,F i x := fun _ o => (mem_filter.mp o).2.1
        obtain ⟨i,i0,y0⟩ := t r e (common w f r)
        exact ⟨i,mem_union_right _ i0,y0,(mem_filter.mp (j i0)).2.2.trans l⟩
      have eq : depth (S \ W) G w r = depth S G w r := by
        apply sum_subset sdiff_subset
        intro i o f
        apply ite_eq_right
        exact fun z => e ⟨i,Classical.byContradiction fun t => f (mem_sdiff.mpr ⟨o,t⟩),z.1⟩
      obtain ⟨i,i0,z⟩ := p.2 r (v.trans_eq eq.symm)
      exact ⟨i,mem_union_left _ i0,z⟩
    have cost : ((V ∪ Y).card:ℝ) ≤ V.card+(2:ℝ) := by
      exact_mod_cast (card_union_le V Y).trans (Nat.add_le_add_left k V.card)
    apply (mul_le_mul_of_nonneg_left cost z.le).trans
    linarith [sum_sdiff sub (f:=w)]


end
end EpsNets3D.Transversals.Rows
