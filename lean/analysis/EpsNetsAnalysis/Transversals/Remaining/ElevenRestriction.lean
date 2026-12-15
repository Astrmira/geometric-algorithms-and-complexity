module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenLift

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

-- 自由性与切割全在原来的十一点上检验，不能把某个三元组的补集缩到四点内。
open FreeSites

-- 先将三元组限制到子样本，再用投影的单射性恢复它的基数。
theorem pull_triple {α : Type} [DecidableEq α] {A : Finset α} {S : Finset A} {T : Finset α}
    (sub : T ⊆ S.image Subtype.val) (n : T.card = 3) :
    ∃ U ⊆ S, U.card = 3 ∧ ∀ i : A, i ∈ U ↔ i.val ∈ T := by
  let U := S.filter (fun i => i.val ∈ T)
  have eq : U.image Subtype.val = T := by
    ext x
    constructor
    · intro h
      obtain ⟨i,hi,rfl⟩ := mem_image.mp h
      exact (mem_filter.mp hi).2
    intro h
    obtain ⟨i,hi,rfl⟩ := mem_image.mp (sub h)
    exact mem_image.mpr ⟨i,mem_filter.mpr ⟨hi,h⟩,rfl⟩
  have inc (i : A) : i ∈ U ↔ i.val ∈ T := by
    refine ⟨fun h => (mem_filter.mp h).2,fun h => ?_⟩
    rw [← eq] at h
    obtain ⟨j,hj,e⟩ := mem_image.mp h
    exact Subtype.ext e ▸ hj
  have k : U.card = 3 := by rw [← card_image_of_injective U Subtype.val_injective,eq,n]
  exact ⟨U,filter_subset _ _,k,inc⟩

theorem lift_free (A : Finset Point) (S : Finset A) (u : convex_free (lifted A) S) :
    free A (S.image Subtype.val) := by
  intro T sub n g l p r
  obtain ⟨U,d,k,inc⟩ := pull_triple sub n
  obtain ⟨a,ha⟩ := lift_plane l
  refine u U d k ⟨a,fun i hi => ?_,fun i hi => ?_⟩
  · change 0 < eval a (parabola i.val)
    rw [ha];exact p _ ((inc i).mp hi)
  change eval a (parabola i.val) < 0
  rw [ha]
  exact r _ i.property (mt (inc i).mpr hi)

theorem restrict_eleven (o : Obstruction) : ElevenObstruction := by
  intro A k
  obtain ⟨S,n,u⟩ := real_four o (lifted A) (by rw [Fintype.card_coe,k]) (lift_vertex A)
  refine ⟨S.image Subtype.val,?_,?_,lift_free A S u⟩
  · intro x h
    obtain ⟨i,_,rfl⟩ := mem_image.mp h
    exact i.property
  rwa [card_image_of_injective _ Subtype.val_injective]

def freeFours (P : Finset Point) := (P.powersetCard 4).filter (free P)

theorem free_large {A Q P : Finset Point} (s : A ⊆ P) (u : free A Q) :
    free P Q := fun T t k f l a b => u T t k f l a (fun i hi => b i (s hi))

-- 每个十一元子集至少贡献一次，每个合格四元集至多出现于相应的七元扩张中。
theorem count_fours {α : Type} [DecidableEq α] (P : Finset α) (h : 11 ≤ P.card) (good : Finset α → Prop)
    (w : ∀ A ⊆ P, A.card = 11 → ∃ Q ⊆ A, Q.card = 4 ∧ good Q) :
    P.card.choose 4 ≤ ((P.powersetCard 4).filter good).card * (11 : ℕ).choose 4 := by
  let D := (P.powersetCard 4).filter good
  let ext (Q : Finset α) := ((P \ Q).powersetCard 7).image (fun R => Q ∪ R)
  have sub : P.powersetCard 11 ⊆ D.biUnion ext := by
    intro A ha
    obtain ⟨s,c⟩ := mem_powersetCard.mp ha
    obtain ⟨Q,u,q,j⟩ := w A s c
    refine mem_biUnion.mpr ⟨Q,mem_filter.mpr ⟨mem_powersetCard.mpr ⟨u.trans s,q⟩,j⟩,
      mem_image.mpr ⟨A \ Q,mem_powersetCard.mpr ⟨?_,?_⟩,?_⟩⟩
    · intro p hp
      obtain ⟨a,b⟩ := mem_sdiff.mp hp
      exact mem_sdiff.mpr ⟨s a,b⟩
    · rw [card_sdiff_of_subset u,c,q]
    ext p
    simp only [mem_union,mem_sdiff]
    exact ⟨fun e => e.elim (fun l => u l) And.left, fun l => by
      by_cases f : p ∈ Q
      · exact Or.inl f
      exact Or.inr ⟨l,f⟩⟩
  have each (Q) (u : Q ∈ D) : (ext Q).card ≤ (P.card-4).choose 7 := by
    obtain ⟨s,k⟩ := mem_powersetCard.mp (mem_filter.mp u).1
    apply card_image_le.trans
    rw [card_powersetCard,card_sdiff_of_subset s,k]
  have b := (card_le_card sub).trans (card_biUnion_le_card_mul _ _ _ each)
  rw [card_powersetCard] at b
  apply le_of_mul_le_mul_right _ (Nat.choose_pos (show 7 ≤ P.card-4 by omega))
  rw [show P.card.choose 4 * (P.card-4).choose 7 = P.card.choose 11 * (11 : ℕ).choose 4
    from (Nat.choose_mul (s:=4) (k:=11) (n:=P.card) (by decide)).symm]
  change _ ≤ D.card * _ * _
  rw [mul_right_comm D.card]
  exact Nat.mul_le_mul_right _ b

theorem multiplicity_of (o : ElevenObstruction) (P : Finset Point) (h : 11 ≤ P.card) :
    P.card.choose 4 ≤ (freeFours P).card * (11 : ℕ).choose 4 := by
  apply count_fours P h (free P)
  intro A s c
  obtain ⟨Q,u,q,j⟩ := o A c
  exact ⟨Q,u,q,free_large s j⟩

end
end EpsNets3D.Transversals.Eleven
