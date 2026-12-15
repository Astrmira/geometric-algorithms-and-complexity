module

public import EpsNetsAnalysis.Transversals.Priority.Greedy

@[expose] public section

namespace EpsNets3D.Transversals.Priority
noncomputable section
open scoped Classical
open Finset

/-- 一个大小不超过样本一半的网，排除过多标号被少数集合的并打散。 -/
theorem unions {α : Type} {S T : Finset α} {F : Finset (Finset α)} {j s : ℕ}
    (incl : T ⊆ S) (small : 2*T.card ≤ S.card)
    (hits : ∀ e ∈ F, s ≤ (e ∩ S).card → (e ∩ T).Nonempty)
    (realize : ∀ R ⊆ S, ∃ H ⊆ F, H.card ≤ j ∧ S ∩ H.biUnion id = R) :
    S.card ≤ 2*j*s := by
  obtain ⟨H,hH,hj,eq⟩ := realize (S \ T) sdiff_subset
  have hs (e) (he : e ∈ H) : (e ∩ S).card ≤ s := by
    by_contra! h
    obtain ⟨i,hi⟩ := hits e (hH he) h.le
    obtain ⟨ei,ti⟩ := mem_inter.mp hi
    have mem : i ∈ S ∩ H.biUnion id :=
      mem_inter.mpr ⟨incl ti,mem_biUnion.mpr ⟨e,he,ei⟩⟩
    rw [eq] at mem
    exact (mem_sdiff.mp mem).2 ti
  have b : (S \ T).card ≤ j*s := by
    rw [← eq]
    apply le_trans (b:=(H.biUnion fun e => e ∩ S).card)
    · apply card_le_card
      intro i hi
      obtain ⟨m,hi⟩ := mem_inter.mp hi
      obtain ⟨e,he,t⟩ := mem_biUnion.mp hi
      exact mem_biUnion.mpr ⟨e,he,mem_inter.mpr ⟨t,m⟩⟩
    refine card_biUnion_le.trans ((sum_le_sum hs).trans ?_)
    simpa using Nat.mul_le_mul_right s hj
  rw [card_sdiff_of_subset incl] at b
  rw [Nat.mul_assoc]
  omega

end
end EpsNets3D.Transversals.Priority
