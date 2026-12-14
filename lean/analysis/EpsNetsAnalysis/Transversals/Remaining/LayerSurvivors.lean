module

public import EpsNetsAnalysis.Transversals.Remaining.LayerVisible

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

omit [DecidableEq A] in
theorem Ordered.front {a : Score} (o : Ordered v a) (l : p ∉ visible v j) :
    j+1 ≤ (ahead v (visible v j) a p).card := by
  let U := univ.filter fun i => i ∉ visible v j
  obtain ⟨x,t,h⟩ := exists_max_image U (fun i => a (v i))
    ⟨p,mem_filter.mpr ⟨mem_univ _,l⟩⟩
  have m : j < (topAt v x a).card := lt_of_not_ge fun z =>
    (mem_filter.mp t).2 (visible_iff.mpr ⟨a,o,z⟩)
  refine le_trans m (card_le_card ?_)
  intro i y
  have b := (mem_filter.mp y).2
  exact mem_filter.mpr ⟨Classical.byContradiction (fun z =>
    b.not_ge (h i (mem_filter.mpr ⟨mem_univ _,z⟩))),
    (h p (mem_filter.mpr ⟨mem_univ _,l⟩)).trans_lt b⟩

theorem front_nonzero (g : General v univ) {a : Score} (e : a ≠ 0)
    (l : p ∉ visible v j) :
    j+1 ≤ (ahead v (visible v j) a p).card := by
  obtain ⟨w,t,r⟩ := order_first g p e
  have d (b : Score) : ahead v (visible v j) b p = visible v j ∩ topAt v p b := by
    ext;simp [ahead,topAt]
  rw [d,← r,← d]
  exact t.front l

theorem front_pair (v : A → Space 3) (S : Finset A) (p : A) (a : Score) :
    (ahead v S a p).card + (ahead v S (-a) p).card ≤ (S \ Flat v a (a (v p))).card := by
  have d : Disjoint (ahead v S a p) (ahead v S (-a) p) := by
    apply disjoint_left.mpr
    intro i l r
    have e := (mem_filter.mp r).2
    simp only [LinearMap.neg_apply,neg_lt_neg_iff] at e
    exact e.not_gt (mem_filter.mp l).2
  rw [← card_union_of_disjoint d]
  apply card_le_card
  intro i l
  simp only [ahead,mem_union,mem_filter,LinearMap.neg_apply,neg_lt_neg_iff] at l
  simp only [Finset.mem_sdiff,Flat,mem_filter,mem_univ,true_and]
  rcases l with ⟨t,h⟩|⟨t,h⟩
  · exact ⟨t,h.ne.symm⟩
  exact ⟨t,h.ne⟩

theorem enough_visible (g : General v univ) (m : 2*j+4 ≤ Fintype.card A) :
    2*j+4 ≤ (visible v j).card := by
  by_cases d : ∀ x, x ∈ visible v j
  · rw [eq_univ_of_forall d,card_univ];exact m
  push Not at d
  obtain ⟨x,l⟩ := d
  obtain ⟨a,o⟩ := ordered_exists g
  have o' : Ordered v (-a) := by
    intro i k y
    simp only [Function.comp_apply,LinearMap.neg_apply,neg_inj] at y
    exact o y
  have s := (add_le_add (o.front l) (o'.front l)).trans ((front_pair _ _ _ _).trans
      (card_le_card sdiff_subset))
  obtain ⟨p,t,q,u,w⟩ := one_lt_card.mp (show 1 < (visible v j).card by omega)
  obtain ⟨z,b,e,h⟩ := through_three ![x,p,q] v
  have sub : ({p,q} : Finset A) ⊆ Flat v z (z (v x)) := by
    have ep : z (v p) = z (v x) := (h 1).trans (h 0).symm
    have eq : z (v q) = z (v x) := (h 2).trans (h 0).symm
    exact insert_subset (mem_filter.mpr ⟨mem_univ _,ep⟩)
      (singleton_subset_iff.mpr (mem_filter.mpr ⟨mem_univ _,eq⟩))
  have inc : ({p,q} : Finset A) ⊆ visible v j := insert_subset t (singleton_subset_iff.mpr u)
  have h1 := (add_le_add (front_nonzero g e l) (front_nonzero g (neg_ne_zero.mpr e) l)).trans
    ((front_pair _ _ _ _).trans (card_le_card (sdiff_subset_sdiff (Subset.refl _) sub)))
  rw [card_sdiff_of_subset inc,card_insert_of_notMem (by simpa using w),card_singleton] at h1
  omega

end
end EpsNets3D.Transversals.Records
