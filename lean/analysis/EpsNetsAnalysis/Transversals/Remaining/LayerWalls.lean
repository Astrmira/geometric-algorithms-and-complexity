module

public import EpsNetsAnalysis.Transversals.Remaining.LayerCurve

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

theorem diff_walls (g : General v univ) (m : 4 ≤ Fintype.card A) (b : Selector v)
    (r : ℕ) {p q : A} (n : q ≠ p) :
    Walls (LinearMap.ker (gapAt v p q)) (gapAt v p) (tieSide p q) (diffTally b r p q) := by
  intro a u i k l y
  have e : a (v q) = a (v p) := sub_eq_zero.mp (LinearMap.mem_ker.mp u)
  have d : a (v i) = a (v p) := sub_eq_zero.mp l
  obtain ⟨t,w⟩ := tie_mem.mp k
  have eq : ({p,q,i} : Finset A).card = 3 := by simp [n.symm,t.symm,w.symm]
  let T : Parts A 3 := ⟨{p,q,i},mem_powersetCard.mpr ⟨subset_univ _,eq⟩⟩
  have same (x) (h : x ∈ T.val) : a (v x) = a (v p) := by
    simp only [T,mem_insert,mem_singleton] at h
    rcases h with rfl|rfl|rfl
    · rfl
    · exact e
    · exact d
  have off (x) (h : x ∉ T.val) : a (v x) ≠ a (v p) := by
    simp only [T,mem_insert,mem_singleton,not_or] at h
    exact sub_ne_zero.mp (y _ (mem_erase.mpr ⟨h.2.2,tie_mem.mpr ⟨h.2.1,h.1⟩⟩))
  have sub : topAt v p a ⊆ T.valᶜ := fun x h => mem_compl.mpr fun j =>
    (mem_filter.mp h).2.ne (same x j).symm
  have sz := card_le_card sub
  rw [card_compl,size_part] at sz
  have ne : i ∉ topAt v p a := fun h => (mem_filter.mp h).2.ne d.symm
  rw [top_pair _ _ _ _ e,← sub_eq_zero,diff_change b _ _ _ ne (by omega),
    unique_triple (T:=T) b r rfl,level_curve g m b r T p same off,sub_self]

theorem level_pair_size (p q : A) (n : q ≠ p) (T : Parts A 3)
    (u : p ∈ T.val) (k : q ∈ T.val) :
    (T.val ∩ tieSide p q).card = 1 := by
  have sub : ({p,q} : Finset A) ⊆ T.val := insert_subset u (singleton_subset_iff.mpr k)
  rw [show T.val ∩ tieSide p q = T.val \ {p,q} by
    ext i;simp only [mem_inter,tie_mem,Finset.mem_sdiff,mem_insert,mem_singleton];tauto,
    card_sdiff_of_subset sub,size_part]
  simp [n.symm]

end
end EpsNets3D.Transversals.Records
