module

public import EpsNetsAnalysis.Transversals.Rank.Model

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

def slice (I : Type) [Fintype I] (k : ℕ) := (univ : Finset I).powersetCard k
def fiber (S : Finset I) (k : ℕ) := (slice I k).filter (S ⊆ ·)
def ways (n k : ℕ) := (n.choose k:ℝ)

@[simp] theorem slice_mem : S ∈ slice I k ↔ S.card=k := by simp [slice]
@[simp] theorem fiber_mem : T ∈ fiber S k ↔ T.card=k ∧ S ⊆ T := by simp [fiber]
@[simp] theorem card_slice : (slice I k).card = (Fintype.card I).choose k :=
  by rw [slice,card_powersetCard,card_univ]

theorem ways_pos (s : k ≤ n) : 0 < ways n k := Nat.cast_pos.mpr (Nat.choose_pos s)
theorem ways_nonneg (n k : ℕ) : 0 ≤ ways n k := Nat.cast_nonneg _
theorem slice_ne (I : Type) [Fintype I] (a : k ≤ Fintype.card I) :
    (slice I k).Nonempty := card_pos.mp (by rw [card_slice];exact Nat.choose_pos a)

theorem card_fiber (a : S.card ≤ k) :
    (fiber S k).card = (Fintype.card I-S.card).choose (k-S.card) := by
  rw [←show (univ\S).card=Fintype.card I-S.card from by rw [card_sdiff_of_subset (subset_univ _),card_univ],←card_powersetCard]
  refine card_bij (fun T _ => T\S) ?_ ?_ ?_
  · intro T v
    obtain ⟨g,h⟩ := fiber_mem.mp v
    rw [mem_powersetCard,card_sdiff_of_subset h,g]
    exact ⟨sdiff_subset_sdiff (subset_univ _) (Subset.refl _),rfl⟩
  · intro T u V v e
    calc
      _ = (T\S) ∪ S := (sdiff_union_of_subset (fiber_mem.mp u).2).symm
      _ = _ := by rw [e,sdiff_union_of_subset (fiber_mem.mp v).2]
  intro T y
  obtain ⟨u,v⟩ := mem_powersetCard.mp y
  have g : Disjoint T S := disjoint_left.mpr fun i e => (mem_sdiff.mp (u e)).2
  refine ⟨T∪S,fiber_mem.mpr ⟨by rw [card_union_of_disjoint g,v];omega,subset_union_right⟩,?_⟩
  ext i
  have l : i ∈ T → i ∉ S := fun e => disjoint_left.mp g e
  simp only [mem_sdiff,mem_union]
  tauto

theorem fiber_ne (a : S.card ≤ k) (b : k ≤ Fintype.card I) : (fiber S k).Nonempty :=
  card_pos.mp (by rw [card_fiber a];exact Nat.choose_pos (by omega))

omit [Fintype I] in
theorem join_card (S T : Finset I) :
    (S∪T).card = S.card + (T\S).card := by
  have b : S ∪ (T\S) = S∪T := by ext;simp only [mem_union,mem_sdiff];tauto
  have e : Disjoint S (T\S) := disjoint_left.mpr fun i k l => (mem_sdiff.mp l).2 k
  exact b ▸ card_union_of_disjoint e

end
end EpsNets3D.Transversals.Rank
