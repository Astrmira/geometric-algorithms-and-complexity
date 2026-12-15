module

public import EpsNetsAnalysis.Transversals.Remaining.DrawCost

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Shallow Prob
open scoped Classical
noncomputable section

structure Block (I : Type) [Fintype I] where
  base : Finset I
  family : Finset (Finset I)
  pos : base.Nonempty
  small : risk family (localLaw base pos) ∅ rounds ≤ 1-eta

namespace Block

variable {I : Type} [Fintype I] (C : Block I)

def law := localLaw C.base C.pos

-- 势函数是再抽 0 到 b−1 个局部点后的失败概率之和。
def pot (S : Finset I) :=
  ∑ t ∈ range rounds, risk C.family C.law S t

theorem antitone {S T : Finset I} (h : S ⊆ T) : C.pot T ≤ C.pot S :=
  sum_le_sum (fun t _ => mono_risk _ _ h t)

theorem sandwich (S : Finset I) :
    penalty C.family S ≤ C.pot S ∧ C.pot S ≤ rounds * penalty C.family S := by
  constructor
  · rw [← first C.family C.law S]
    exact single_le_sum (f := risk C.family C.law S)
      (fun t _ => (risk_bounds _ _ _ t).1) (mem_range.mpr enough)
  · apply (sum_le_sum (s:=range rounds) (fun t _ => (risk_bounds C.family C.law S t).2)).trans
    rw [sum_const,card_range,nsmul_eq_mul]

theorem nonneg (S : Finset I) : 0 ≤ C.pot S :=
  le_trans (by unfold penalty;split <;> norm_num) (C.sandwich S).1

theorem top (S : Finset I) : C.pot S ≤ rounds := by
  apply (C.sandwich S).2.trans
  unfold penalty
  split <;> simp

theorem repair (S : Finset I) : ∃ U : Finset I, (U.card:ℝ) ≤ rounds * C.pot S ∧
    ∀ T ∈ C.family, ∃ i ∈ S ∪ U, i ∈ T := by
  by_cases b : missed C.family S
  · have ok : ∃ x : Word I rounds, ¬ missed C.family (∅ ∪ draws x) := by
      by_contra! no
      have eq : risk C.family C.law ∅ rounds = 1 := by
        simp only [risk,penalty,no,↓reduceIte,Law.avg_const]
      have sm : risk C.family C.law ∅ rounds ≤ 1-eta := C.small
      linarith only [sm,eq,success]
    obtain ⟨x,h⟩ := ok
    refine ⟨draws x,?_,?_⟩
    · have d : (draws x).card ≤ rounds :=
        card_image_le.trans (by simp)
      have q := (C.sandwich S).1
      rw [penalty,ite_eq_left b] at q
      exact (Nat.cast_le.mpr d).trans (le_mul_of_one_le_right (Nat.cast_nonneg _) q)
    · intro T m
      by_contra! nh
      exact h ⟨T,m,fun i hi => nh i (mem_union_right _ (by simpa using hi))⟩
  · refine ⟨∅,?_,?_⟩
    · rw [card_empty,Nat.cast_zero]
      exact mul_nonneg (Nat.cast_nonneg _) (C.nonneg S)
    · intro T m
      by_contra! nh
      exact b ⟨T,m,fun i hi => nh i (mem_union_left _ hi)⟩

theorem telescope (S : Finset I) :
    C.law.avg (fun i => C.pot S - C.pot (insert i S)) =
      penalty C.family S - risk C.family C.law S rounds := by
  have d := sum_range_sub' (risk C.family C.law S) rounds
  rw [first,sum_sub_distrib] at d
  rw [Law.avg_sub,Law.avg_const,pot]
  change _ - C.law.avg (fun i => ∑ t ∈ range rounds, risk C.family C.law (insert i S) t) = _
  rw [Law.avg_sum (f := fun t i => risk C.family C.law (insert i S) t)]
  simp_rw [← risk_succ]
  exact d

theorem rebate (S : Finset I) :
    (eta/rounds)*C.pot S ≤ C.law.avg (fun i => C.pot S - C.pot (insert i S)) := by
  have l : (0:ℝ) < rounds := by exact_mod_cast enough
  rw [telescope]
  apply (mul_le_mul_of_nonneg_left (C.sandwich S).2 (div_nonneg success.le l.le)).trans
  rw [← mul_assoc,div_mul_cancel₀ _ l.ne']
  have h : risk C.family C.law S rounds ≤ 1-eta :=
    (mono_risk _ _ (empty_subset S) _).trans C.small
  have q := (risk_bounds C.family C.law S rounds).2
  unfold penalty at q ⊢
  split_ifs at q ⊢ <;> linarith only [h,q]

theorem summed (S : Finset I) :
    C.base.card*((eta/rounds)*C.pot S) ≤ ∑ i : I, (C.pot S - C.pot (insert i S)) := by
  apply (mul_le_mul_of_nonneg_left (C.rebate S) (Nat.cast_nonneg C.base.card)).trans
  rw [law,local_avg]
  exact sum_le_sum_of_subset_of_nonneg (subset_univ _)
    (fun _ _ _ => sub_nonneg.mpr (C.antitone (subset_insert ..)))

end Block
end
end EpsNets3D.Transversals.Ratios
