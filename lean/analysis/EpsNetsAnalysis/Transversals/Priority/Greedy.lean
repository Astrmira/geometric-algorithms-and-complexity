module

public import EpsNetsAnalysis.NoAlternation

@[expose] public section

namespace EpsNets3D.Transversals.Priority
noncomputable section
open scoped Classical
open Finset

variable {α : Type}

/-- 时段中已由所选静态集合覆盖的存活标号。 -/
def captured (S : Finset α) (H : Finset (Finset α)) := S ∩ H.biUnion id

theorem greedy (S : Finset α) (F : Finset (Finset α)) (q : ℕ) (hq : 0 < q) :
    ∃ H ⊆ F, q * H.card ≤ (captured S H).card ∧
      ∀ e ∈ F, ((S ∩ e) \ H.biUnion id).card < q := by
  let P := F.powerset.filter fun H => q * H.card ≤ (captured S H).card
  have hp : P.Nonempty := ⟨∅, by simp [P]⟩
  obtain ⟨H, hh, hm⟩ := exists_max_image P card hp
  obtain ⟨hs, hc⟩ := mem_filter.mp hh
  refine ⟨H,mem_powerset.mp hs,hc,?_⟩
  intro e he
  by_contra! heq
  have no : e ∉ H := by
    intro h
    have hsub : S ∩ e ⊆ H.biUnion id := fun i hi =>
      mem_biUnion.mpr ⟨e,h,(mem_inter.mp hi).2⟩
    rw [sdiff_eq_empty_iff_subset.mpr hsub, card_empty] at heq
    omega
  have hi : insert e H ∈ P := by
    refine mem_filter.mpr ⟨mem_powerset.mpr (insert_subset he (mem_powerset.mp hs)),?_⟩
    have sub : captured S H ∪ ((S ∩ e) \ H.biUnion id) ⊆ captured S (insert e H) := by
      intro i h
      rcases mem_union.mp h with h|h
      · obtain ⟨hi, hj⟩ := mem_inter.mp h
        obtain ⟨x,hx,m⟩ := mem_biUnion.mp hj
        exact mem_inter.mpr ⟨hi,mem_biUnion.mpr ⟨x,mem_insert_of_mem hx,m⟩⟩
      · obtain ⟨hi, hj⟩ := mem_inter.mp (mem_sdiff.mp h).1
        exact mem_inter.mpr ⟨hi,mem_biUnion.mpr ⟨e,mem_insert_self ..,hj⟩⟩
    have dis : Disjoint (captured S H) ((S ∩ e) \ H.biUnion id) :=
      disjoint_left.mpr fun _ h t => (mem_sdiff.mp t).2 (mem_inter.mp h).2
    refine le_trans ?_ (card_le_card sub)
    rw [card_union_of_disjoint dis,card_insert_of_notMem no,Nat.mul_add,Nat.mul_one]
    exact Nat.add_le_add hc heq
  have h := hm _ hi
  rw [card_insert_of_notMem no] at h
  omega

theorem early (E : Finset α) (H : Finset (Finset α)) (k : ℕ)
    (hk : ∀ e ∈ H, (E ∩ e).card ≤ k) :
    (captured E H).card ≤ k * H.card := by
  have sub : captured E H ⊆ H.biUnion (fun e => E ∩ e) := by
    intro i hi
    obtain ⟨h,h'⟩ := mem_inter.mp hi
    obtain ⟨e,he,m⟩ := mem_biUnion.mp h'
    exact mem_biUnion.mpr ⟨e,he,mem_inter.mpr ⟨h,m⟩⟩
  refine (card_le_card sub).trans (card_biUnion_le.trans ?_)
  simpa [Nat.mul_comm] using sum_le_sum hk

end
end EpsNets3D.Transversals.Priority
