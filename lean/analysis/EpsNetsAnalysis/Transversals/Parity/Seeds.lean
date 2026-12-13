module

public import EpsNetsAnalysis.Transversals.Parity.Odd

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

/-- 在有限预序中，若每个主下集的权重和为零，则总和为零。
等价类中允许有多个元素。 -/
theorem down_zero (D : I → Finset I) (w : I → Bit) (B : Finset I)
    (refl : ∀ i ∈ B, i ∈ D i)
    (trans : ∀ i ∈ B, ∀ j ∈ D i, D j ⊆ D i)
    (down : ∀ i ∈ B, D i ⊆ B)
    (zero : ∀ i ∈ B, ∑ j ∈ D i, w j = 0) :
    ∑ j ∈ B, w j = 0 := by
  induction B using Finset.strongInductionOn with
  | _ B ih =>
    by_cases ne : B.Nonempty
    · obtain ⟨i,u,top⟩ := exists_max_image B (fun i => (D i).card) ne
      let V := B.filter (fun j => i ∉ D j)
      have v : V ⊆ B := filter_subset _ _
      have proper : V ⊂ B := ⟨v,fun h => (mem_filter.mp (h u)).2 (refl _ u)⟩
      have closed (j) (hj : j ∈ V) : D j ⊆ V := by
        obtain ⟨a,e⟩ := mem_filter.mp hj
        exact fun k hk => mem_filter.mpr ⟨down _ a hk,fun t => e (trans _ a k hk t)⟩
      have union : V ∪ D i = B := by
        apply Subset.antisymm (union_subset v (down _ u))
        intro j hj
        by_cases h : i ∈ D j
        · have eq := eq_of_subset_of_card_le (trans _ hj _ h) (top _ hj)
          exact mem_union_right _ (eq.symm ▸ refl _ hj)
        exact mem_union_left _ (mem_filter.mpr ⟨hj,h⟩)
      have run (U : Finset I) (ss : U ⊆ V) (d : ∀ i ∈ U, D i ⊆ U) :
          ∑ j ∈ U, w j = 0 :=
        ih U ⟨ss.trans v,fun f => proper.2 (f.trans ss)⟩
          (fun j h => refl j (v (ss h))) (fun j h => trans j (v (ss h))) d
          (fun j h => zero j (v (ss h)))
      have a := run V (Subset.refl V) closed
      have b := run (V ∩ D i) inter_subset_left fun j hj =>
        subset_inter (closed j (mem_inter.mp hj).1) (trans i u j (mem_inter.mp hj).2)
      have e : (∑ j ∈ V ∪ D i, w j) + (∑ j ∈ V ∩ D i, w j) =
          (∑ j ∈ V, w j) + ∑ j ∈ D i, w j := sum_union_inter
      rw [union,a,b,zero i u,zero_add,add_zero] at e
      exact e
    · rw [not_nonempty_iff_eq_empty.mp ne,sum_empty]

/-- 给任意整系数分裂选零个或一个种子，使余下半值坐标的总系数为偶数。 -/
theorem new_seed [Fintype I] [Fintype E] (x : Expands H s) (room : 10*R ≤ s)
    (m : Maximal H s A F) (ha : A.card < R) (w : I → Bit) :
    ∃ B G, B.card ≤ A.card + 1 ∧ Maximal H s B G ∧ F ⊆ G ∧
      region H A F ⊆ region H B G ∧ (∑ j ∈ univ \ region H B G, w j) = 0 := by
  by_cases even : (∑ j ∈ univ \ region H A F, w j) = 0
  · exact ⟨A,F,by omega,m,Subset.refl _,Subset.refl _,even⟩
  choose L n using fun i => max_exists H s (insert i A)
  let J := region H A F
  let K := fun i => region H (insert i A) (L i)
  let D := fun i => K i \ J
  have bound (i) : (L i).card ≤ 5*R :=
    ((n i).small x).trans (Nat.mul_le_mul_left _ ((card_insert_le _ _).trans ha))
  have add (i) : A ⊆ K i := (subset_insert _ _).trans (seed_in _ _ _)
  have r (i) : (L i).card + F.card ≤ s := by have := bound i; have := m.small x; omega
  have hit (i) : i ∈ K i := seed_in H (insert i A) (L i) (mem_insert_self _ _)
  have incl (i) : J ⊆ K i := (n i).incl m (add i) (r i)
  have step (i j) (h : j ∈ D i) : D j ⊆ D i := by
    have seed : insert j A ⊆ K i := insert_subset (mem_sdiff.mp h).1 (add i)
    have le : (L i).card+(L j).card ≤ s := by have := bound i;have := bound j;omega
    exact sdiff_subset_sdiff ((n i).incl (n j) seed le) (Subset.refl _)
  have some_up : ∃ i ∈ univ \ J, (∑ j ∈ D i, w j) ≠ 0 := by
    by_contra! no
    exact even (down_zero D w (univ \ J)
      (fun i hi => mem_sdiff.mpr ⟨hit i,(mem_sdiff.mp hi).2⟩)
      (fun i _ => step i)
      (fun _ _ _ h => mem_sdiff.mpr ⟨mem_univ _,(mem_sdiff.mp h).2⟩) no)
  obtain ⟨i,_,odd⟩ := some_up
  refine ⟨insert i A,L i,card_insert_le _ _,n i,(n i).subset m (add i) (r i),incl i,?_⟩
  have split : (univ \ K i) ∪ D i = univ \ J := by
    ext j
    simp only [D,mem_union,mem_sdiff,mem_univ,true_and]
    have imp : j ∈ J → j ∈ K i := @incl i j
    tauto
  have dis : Disjoint (univ \ K i) (D i) := disjoint_left.mpr fun _ f d =>
    (mem_sdiff.mp f).2 (mem_sdiff.mp d).1
  have h := sum_union (f := w) dis
  rw [split,(binary _).resolve_left odd,(binary _).resolve_left even] at h
  exact add_right_cancel (h.symm.trans (zero_add _).symm)

end
end EpsNets3D.Transversals.Parity
