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

def smallFaces (b : Selector v) (S : Finset A) (r : ℕ) :=
  ∑ T : Parts A 3, flag (T.val ⊆ S) *
    (flag ((high b T ∩ S).card ≤ r) + flag ((low b T ∩ S).card ≤ r))

-- 经典的三维浅层面数上界。每个无序三元组均计入两个有向开侧。
def Welzl3 :=
  ∀ {A : Type} [Fintype A] [DecidableEq A] (v : A → Space 3),
    General v univ → ∀ (b : Selector v) (S : Finset A) (r : ℕ), 2*r+4 ≤ S.card →
    smallFaces b S r ≤ ∑ j ∈ range (r+1), (cap S.card j:ℝ)

theorem prefix_flag (k r : ℕ) :
    (∑ j ∈ range (r+1), flag (k = j)) = flag (k ≤ r) := by
  by_cases h : k ≤ r
  · rw [sum_eq_single k]
    · simp [flag,h]
    · exact fun _ _ n => ite_eq_right n.symm
    exact fun p => (p (mem_range.mpr (Nat.lt_succ_of_le h))).elim
  rw [show flag (k ≤ r) = 0 from ite_eq_right h]
  exact sum_eq_zero fun i l => ite_eq_right (show k ≠ i by have := mem_range.mp l;omega)

theorem prefix_layers (g : General v univ) (b : Selector v) (r : ℕ) :
    (∑ i ∈ range (r+1), facets b id i) =
    ∑ T : Parts A 3, (flag ((high b T).card ≤ r)+flag ((low b T).card ≤ r)) := by
  unfold facets
  rw [sum_comm]
  exact sum_congr rfl fun T _ => by simp_rw [layer_count g,onLayer,sum_add_distrib,prefix_flag]

theorem high_visible (g : General v univ) (b : Selector v) (T : Parts A 3) (r : ℕ)
    (u : (high b T).card ≤ r ∨ (low b T).card ≤ r) : T.val ⊆ visible v r := by
  intro i t
  have d : ∃ a : Score, a ≠ 0 ∧ (topAt v i a).card ≤ r := by
    rcases u with l|l
    · exact ⟨rim b T,b.proper _,by unfold topAt;rw [on_base b t];exact l⟩
    · refine ⟨-rim b T,neg_ne_zero.mpr (b.proper _),?_⟩
      simp only [topAt,LinearMap.neg_apply,neg_lt_neg_iff,on_base b t]
      exact l
  obtain ⟨a,f,c⟩ := d
  obtain ⟨w,o,z⟩ := order_first g i f
  exact visible_iff.mpr ⟨w,o,by rw [z];exact c⟩

theorem trim_layers (g : General v univ) (b : Selector v) (r : ℕ) :
    (∑ i ∈ range (r+1), facets b id i) ≤ smallFaces b (visible v r) r := by
  rw [prefix_layers g,smallFaces]
  refine sum_le_sum fun T _ => ?_
  by_cases l : (high b T).card ≤ r ∨ (low b T).card ≤ r
  · rw [show flag (T.val ⊆ visible v r) = 1 from ite_eq_left (high_visible g b T r l),one_mul]
    exact add_le_add (flag_mono fun u => (card_le_card inter_subset_left).trans u)
      (flag_mono fun u => (card_le_card inter_subset_left).trans u)
  rw [show flag ((high b T).card ≤ r) = 0 from ite_eq_right (mt Or.inl l),
    show flag ((low b T).card ≤ r) = 0 from ite_eq_right (mt Or.inr l),add_zero]
  exact mul_nonneg (flag_nn _) (add_nonneg (flag_nn _) (flag_nn _))

end
end EpsNets3D.Transversals.Records
