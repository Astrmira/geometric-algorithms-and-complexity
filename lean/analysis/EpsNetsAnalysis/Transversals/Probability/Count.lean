module

public import EpsNetsAnalysis.Transversals.Probability.Model
public import Mathlib.Data.Nat.Choose.Bounds
public import Mathlib.Data.Finset.Powerset

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] [DecidableEq I]

theorem triples_card (I : Type) [Fintype I] [DecidableEq I] :
    Fintype.card (Triple I) = (Fintype.card I).choose 3 := by
  have u : (univ : Finset (Triple I)).image Subtype.val =
      (univ : Finset I).powersetCard 3 := by
    ext S
    constructor
    · intro h
      obtain ⟨i,_,rfl⟩ := mem_image.mp h
      exact mem_powersetCard.mpr ⟨subset_univ _,i.property⟩
    intro h
    exact mem_image.mpr ⟨⟨S,(mem_powersetCard.mp h).2⟩,mem_univ _,rfl⟩
  have eq := congrArg card u
  rwa [card_image_of_injective _ Subtype.val_injective,card_univ,card_powersetCard,card_univ] at eq

def smallSets (I : Type) [Fintype I] [DecidableEq I] (k : ℕ) :=
  (range (k+1)).biUnion fun j => (univ : Finset I).powersetCard j

theorem small_mem {U : Finset I} {k : ℕ} : U ∈ smallSets I k ↔ U.card ≤ k := by
  constructor
  · intro h
    obtain ⟨j,hj,e⟩ := mem_biUnion.mp h
    rw [(mem_powersetCard.mp e).2]
    exact Nat.le_of_lt_succ (mem_range.mp hj)
  intro h
  exact mem_biUnion.mpr ⟨U.card,mem_range.mpr (by omega),mem_powersetCard.mpr ⟨subset_univ _,rfl⟩⟩

theorem small_count (n : 0 < Fintype.card I) (k : ℕ) :
    (smallSets I k).card ≤ (k+1)*(Fintype.card I)^k := by
  unfold smallSets
  apply le_trans card_biUnion_le
  have b (j : ℕ) (h : j ∈ range (k+1)) :
      ((univ : Finset I).powersetCard j).card ≤ (Fintype.card I)^k := by
    rw [card_powersetCard,card_univ]
    exact (Nat.choose_le_pow _ _).trans (Nat.pow_le_pow_right n (Nat.le_of_lt_succ (mem_range.mp h)))
  apply le_trans (sum_le_sum b)
  rw [sum_const,card_range,smul_eq_mul]

def inside (U : Finset I) := univ.filter fun e : Triple I => e.val ⊆ U

theorem inside_count (U : Finset I) :
    (inside U).card ≤ 2^U.card := by
  have eq : (inside U).image Subtype.val ⊆ U.powerset := by
    intro S h
    obtain ⟨e,m,rfl⟩ := mem_image.mp h
    exact mem_powerset.mpr (mem_filter.mp m).2
  have ht := card_le_card eq
  rwa [card_image_of_injective _ Subtype.val_injective,card_powerset] at ht

/-- 固定已有顶点后，剩余至多 k 个顶点可承载的边集数。 -/
theorem support_count (n : 0 < Fintype.card I) (Y : Finset (Finset (Triple I)))
    (B : Finset I) (k : ℕ) (cap : ∀ F ∈ Y, (sitesOf F \ B).card ≤ k) :
    Y.card ≤ (k+1)*(Fintype.card I)^k * 2^(2^(B.card+k)) := by
  let W (U : Finset I) := (inside (B ∪ U)).powerset
  have sub : Y ⊆ (smallSets I k).biUnion W := by
    intro F hF
    refine mem_biUnion.mpr ⟨sitesOf F \ B,small_mem.mpr (cap _ hF),mem_powerset.mpr ?_⟩
    intro e he
    refine mem_filter.mpr ⟨mem_univ _,fun i hi => ?_⟩
    by_cases t : i ∈ B
    · exact mem_union_left _ t
    exact mem_union_right _ (mem_sdiff.mpr ⟨mem_sites.mpr ⟨e,he,hi⟩,t⟩)
  have count (U) (hu : U ∈ smallSets I k) : (W U).card ≤ 2^(2^(B.card+k)) := by
    unfold W
    rw [card_powerset]
    apply Nat.pow_le_pow_right (by decide)
    apply le_trans (inside_count _)
    exact Nat.pow_le_pow_right (by decide)
      ((card_union_le _ _).trans (Nat.add_le_add_left (small_mem.mp hu) _))
  apply le_trans ((card_le_card sub).trans card_biUnion_le)
  apply le_trans (sum_le_sum count)
  rw [sum_const,smul_eq_mul]
  exact Nat.mul_le_mul_right _ (small_count n k)

end
end EpsNets3D.Transversals.Prob
