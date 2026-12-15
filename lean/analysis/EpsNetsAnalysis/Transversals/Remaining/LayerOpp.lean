module

public import EpsNetsAnalysis.Transversals.Remaining.LayerWalls

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

omit [DecidableEq A] [Fintype A] in
theorem neg_clear {U : Finset A} {w : A → Score →ₗ[ℝ] ℝ} {x : Score} (h : Clear w U x) :
    Clear w U (-x) := fun i l => by rw [map_neg];exact neg_ne_zero.mpr (h i l)

omit [Fintype A] in
theorem opp_union {U : Finset A} {w : A → Score →ₗ[ℝ] ℝ} {x : Score} (h : Clear w U x) :
    plusSet w U x ∪ plusSet w U (-x) = U ∧ Disjoint (plusSet w U x) (plusSet w U (-x)) := by
  constructor
  · ext i
    simp only [plusSet,mem_union,mem_filter,map_neg,neg_pos]
    by_cases e : i ∈ U
    · simp [e,(lt_or_gt_of_ne (h i e)).symm]
    simp [e]
  exact disjoint_left.mpr fun i l m => by
    have a := (mem_filter.mp l).2
    have d := (mem_filter.mp m).2
    rw [map_neg] at d
    linarith

theorem diff_flip (b : Selector v) (r : ℕ) (m : 4 ≤ Fintype.card A)
    (n : q ≠ p) {x : Score} (h : Clear (gapAt v p) (tieSide p q) x) :
    diffTally b r p q (plusSet (gapAt v p) (tieSide p q) x) +
    diffTally b r p q (plusSet (gapAt v p) (tieSide p q) (-x)) = 0 := by
  let U := plusSet (gapAt v p) (tieSide p q) x
  let V := plusSet (gapAt v p) (tieSide p q) (-x)
  obtain ⟨w,y⟩ := opp_union h
  have e : U.card+V.card = Fintype.card A-2 := by
    unfold U V
    rw [← card_union_of_disjoint y,w,tieSide,card_erase_of_mem (other_mem.mpr n),
      others,card_erase_of_mem (mem_univ _),card_univ]
    omega
  unfold diffTally
  rw [add_add_add_comm,slope_flip e (by omega) r,zero_add,← sum_add_distrib]
  refine sum_eq_zero fun T _ => ?_
  by_cases f : p ∈ T.val ∧ q ∈ T.val
  · have l := level_pair_size p q n T f.1 f.2
    rw [← w,show T.val ∩ (U ∪ V) = (T.val ∩ U) ∪ (T.val ∩ V) by ext i;simp [and_or_left],card_union_of_disjoint
      (Disjoint.mono (inter_subset_right ..) (inter_subset_right ..) y)] at l
    rw [ite_eq_left f,ite_eq_left f,← mul_add]
    have t : gain (T.val ∩ U).card + gain (T.val ∩ V).card = 0 := by
      have r : ((T.val ∩ U).card:ℝ) + ((T.val ∩ V).card:ℝ) = 1 := by exact_mod_cast l
      unfold gain;linarith
    rw [t,mul_zero]
  simp only [ite_eq_right f,zero_add]

theorem tally_walls (g : General v univ) (m : 4 ≤ Fintype.card A) (b : Selector v)
    (r : ℕ) (p : A) : Walls ⊤ (gapAt v p) (others p) (tally b r p) := by
  intro a _ q k l t
  have n := other_mem.mp k
  have u : a ∈ LinearMap.ker (gapAt v p q) := l
  have e := (diff_walls g m b r n).invariant (crossing_two g p q)
    u (Submodule.neg_mem _ u) t (neg_clear t)
  have k0 := diff_flip b r m n t
  rw [← e] at k0
  have eq : a (v q) = a (v p) := sub_eq_zero.mp l
  have y : q ∉ topAt v p a := fun w => (mem_filter.mp w).2.ne eq.symm
  rw [top_pair _ _ _ _ eq] at k0
  rw [top_plus,← sub_eq_zero,tally_diff b r p y]
  linarith

end
end EpsNets3D.Transversals.Records
