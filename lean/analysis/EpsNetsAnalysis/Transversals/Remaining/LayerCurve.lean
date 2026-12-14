module

public import EpsNetsAnalysis.Transversals.Remaining.LayerChange
public import EpsNetsAnalysis.Transversals.Remaining.LayerTriple

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

theorem level_curve (g : General v univ) (m : 4 ≤ Fintype.card A)
    (b : Selector v) (r : ℕ) (T : Parts A 3) (p : A) {a : Score}
    (same : ∀ i ∈ T.val, a (v i) = a (v p)) (off : ∀ i ∉ T.val, a (v i) ≠ a (v p)) :
    onLayer b T r = curve (Fintype.card A) r (topAt v p a).card := by
  have h := layer_size g b T
  unfold curve onLayer
  rcases layer_turn g m b T p same off with u|u
  · rw [u,show Fintype.card A-3-(high b T).card = (low b T).card by omega]
  rw [u,show Fintype.card A-3-(low b T).card = (high b T).card by omega,add_comm]

theorem unique_triple {i : A} (b : Selector v) (r : ℕ) (h : T.val = {p,q,i}) :
    (∑ U : Parts A 3, if p ∈ U.val ∧ q ∈ U.val ∧ i ∈ U.val then onLayer b U r else 0) =
    onLayer b T r := by
  rw [sum_eq_single T]
  · simp [h]
  · intro U _ n
    apply ite_eq_right
    rintro ⟨l,k,t⟩
    apply n
    apply Subtype.ext
    refine (eq_of_subset_of_card_le ?_ (by rw [size_part,size_part])).symm
    rw [h]
    exact insert_subset l (insert_subset k (singleton_subset_iff.mpr t))
  exact fun z => (z (mem_univ _)).elim

theorem top_plus (v : A → Space 3) (p : A) (a : Score) :
    plusSet (gapAt v p) (others p) a = topAt v p a := by
  ext i
  simp only [plusSet,topAt,mem_filter,mem_univ,true_and,other_mem,shift_eq,sub_pos]
  exact and_iff_right_of_imp fun h w => h.ne (by rw [w])

theorem top_pair (v : A → Space 3) (p q : A) (a : Score)
    (e : a (v q) = a (v p)) :
    plusSet (gapAt v p) (tieSide p q) a = topAt v p a := by
  rw [← top_plus]
  ext i
  simp only [plusSet,mem_filter,other_mem,tie_mem,shift_eq,sub_pos]
  exact ⟨fun t => ⟨t.1.2,t.2⟩,fun t => ⟨⟨fun h => t.2.ne (by rw [h,e]),t.1⟩,t.2⟩⟩

end
end EpsNets3D.Transversals.Records
