module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorRoom

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

theorem Trial.normed (D : Trial I) (a : Score)
    (h : ∀ j ∈ D.neg, a (D.site j) < a (D.site D.anchor)) :
    ∃ v, D.base v ∧ ∀ i, (∀ j ∈ D.neg, a (D.site j) < a (D.site i)) → D.above v i := by
  obtain ⟨l,t,b⟩ := exists_max_image D.neg (fun j => a (D.site j)) D.live
  let c := a (D.site D.anchor) - a (D.site l)
  have pos : 0 < c := sub_pos.mpr (h l t)
  let x := (InnerProductSpace.toDual ℝ E).symm a.toContinuousLinearMap
  have e (i j) : ⟪c⁻¹ • x, D.site i - D.site j⟫ =
      (a (D.site i) - a (D.site j))/c := by
    rw [real_inner_smul_left]
    simp [x,div_eq_mul_inv,mul_comm]
  refine ⟨c⁻¹ • x,fun j m => ?_,fun i p j k => ?_⟩
  · rw [e]
    exact (one_le_div pos).mpr (sub_le_sub_left (b _ m) _)
  rw [e]
  exact div_pos (sub_pos.mpr (p j k)) pos

theorem Trial.by_score (D : Trial I) (S : Finset I) :
    D.runs S ↔ ∃ a : Score, (∀ j ∈ D.neg, a (D.site j) < a (D.site D.anchor)) ∧
      ∀ i ∈ S, ∀ j ∈ D.neg, a (D.site j) < a (D.site i) := by
  constructor
  · rintro ⟨v,l,h⟩
    refine ⟨(innerSL ℝ v).toLinearMap,fun j m => ?_,fun i t j m => ?_⟩
    · have q := l j m
      rw [inner_sub_right] at q
      exact sub_pos.mp (zero_lt_one.trans_le q)
    have q := h i t j m
    rw [inner_sub_right] at q
    exact sub_pos.mp q
  rintro ⟨a,p,k⟩
  obtain ⟨v,b,t⟩ := D.normed a p
  exact ⟨v,b,fun i m => t i (k i m)⟩

theorem Trial.reference (h : D.base D.ref) : D.runs ∅ ∧ D.chosen ∅ = D.ref := by
  have r : D.runs ∅ := ⟨_,h,fun _ p => (notMem_empty _ p).elim⟩
  exact ⟨r,r.opt.unique ⟨⟨h,by simp⟩,fun _ _ => by simp⟩⟩

end
end EpsNets3D.Transversals.Records
