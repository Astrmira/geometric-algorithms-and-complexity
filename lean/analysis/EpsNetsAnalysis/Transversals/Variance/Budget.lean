module

public import EpsNetsAnalysis.Transversals.Variance.Core

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

variable [FiniteDimensional ℝ H] {I : Type} {S T D L R : Finset I} {f : I → H} {b : ℕ}

def Fits (P : Finset H) (f : I → H) (L R : Finset I) (b : ℕ) : Prop :=
  ∃ (c : H) (r : ℝ), 0 < r ∧ (∀ x ∈ P, ‖x-c‖ < r) ∧
    (L.filter fun i => ‖f i-c‖ < r).card ≤ b ∧
    (R.filter fun i => ‖f i-c‖ < r).card ≤ b

def Allowed (L R D : Finset I) (b : ℕ) : Prop :=
  D ⊆ L ∪ R ∧ (L ∩ D).card ≤ b ∧ (R ∩ D).card ≤ b

theorem deletion (hp : P.Nonempty) : Fits P f L R b ↔
    ∃ D, Allowed L R D b ∧ Splits P (((L ∪ R) \ D).image f) := by
  constructor
  · rintro ⟨c,r,k,h,a,z⟩
    let D := (L ∪ R).filter fun i => ‖f i-c‖ < r
    have s : Allowed L R D b := by
      refine ⟨filter_subset _ _,le_trans (card_le_card ?_) a,le_trans (card_le_card ?_) z⟩ <;>
        intro i e <;> exact mem_filter.mpr ⟨(mem_inter.mp e).1,
          (mem_filter.mp (mem_inter.mp e).2).2⟩
    obtain ⟨p,m,t⟩ := exists_max_image P (fun x => ‖x-c‖) hp
    let u := (r+‖p-c‖)/2
    have q : ‖p-c‖ < u ∧ u < r := by
      unfold u
      constructor <;> linarith [h _ m]
    have w := (norm_nonneg _).trans_lt q.1
    refine ⟨D,s,c,u^2,fun x hx => pow_lt_pow_left₀ ((t x hx).trans_lt q.1)
      (norm_nonneg _) (by decide),fun y hy => ?_⟩
    obtain ⟨i,g,rfl⟩ := mem_image.mp hy
    obtain ⟨m,n⟩ := mem_sdiff.mp g
    have j : r ≤ ‖f i-c‖ := le_of_not_gt fun e => n (mem_filter.mpr ⟨m,e⟩)
    exact pow_lt_pow_left₀ (q.2.trans_le j) w.le (by decide)
  · rintro ⟨D,⟨_,h,k⟩,s⟩
    obtain ⟨c,r,t,a,z⟩ := (open_ball hp).mpr ((splits_iff hp).mp s)
    have u : ∀ i ∈ L ∪ R, ‖f i-c‖ < r → i ∈ D := by
      intro i m n
      by_contra d
      exact n.asymm (z _ (mem_image_of_mem f (mem_sdiff.mpr ⟨m,d⟩)))
    refine ⟨c,r,t,a,le_trans (card_le_card ?_) h,le_trans (card_le_card ?_) k⟩
    · intro i v
      obtain ⟨g,l⟩ := mem_filter.mp v
      exact mem_inter.mpr ⟨g,u i (mem_union_left _ g) l⟩
    · intro i v
      obtain ⟨g,l⟩ := mem_filter.mp v
      exact mem_inter.mpr ⟨g,u i (mem_union_right _ g) l⟩

theorem survives : Splits P ((S \ D).image f) ↔
    ∀ T ⊆ S, Edge P f T → (T ∩ D).Nonempty := by
  constructor
  · intro s T t e
    by_contra n
    apply edge_iff.mpr _ s
    refine ⟨T,?_,e⟩
    intro i h
    exact mem_sdiff.mpr ⟨t h,fun u => n ⟨i,mem_inter.mpr ⟨h,u⟩⟩⟩
  · intro h
    by_contra n
    obtain ⟨T,t,e⟩ := edge_iff.mp n
    obtain ⟨i,k⟩ := h T (t.trans sdiff_subset) e
    exact (mem_sdiff.mp (t (mem_inter.mp k).1)).2 (mem_inter.mp k).2

theorem budget_iff (hp : P.Nonempty) : Fits P f L R b ↔
    ∃ D, Allowed L R D b ∧ ∀ T ⊆ L ∪ R, Edge P f T → (T ∩ D).Nonempty := by
  rw [deletion hp]
  exact exists_congr fun _ => and_congr_right fun _ => survives

end
end EpsNets3D.Transversals.Variance
