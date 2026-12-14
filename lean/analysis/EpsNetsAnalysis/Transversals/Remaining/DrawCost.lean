module

public import EpsNetsAnalysis.Transversals.Remaining.Future

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Shallow Prob Real
open scoped Classical
noncomputable section

-- 三个绝对常数与站点、轴比数和门槛无关。
def rounds := batch 4 12
def growth : ℝ := (2^18 * 12 * (ell 12)^3)^4
def price : ℝ := exp (delta 12 ^ 2 * rounds / (16*12))
def eta : ℝ := 1 - growth/price

theorem enough : 0 < rounds :=
  (show 0 < 4 by decide).trans (batch_big 4 (by norm_num : (1:ℝ) ≤ 12))

theorem price_pos : 0 < price := exp_pos _
theorem success : 0 < eta := by
  have h : growth < price := room 4 (by norm_num : (1:ℝ) ≤ 12)
  exact sub_pos.mpr ((div_lt_one price_pos).mpr h)

theorem at_most : eta ≤ 1 := by
  apply sub_le_self
  exact div_nonneg (by unfold growth; positivity) price_pos.le

variable {I : Type} [Fintype I] {H : Finset (Finset I)}

theorem local_sample {A : I → Test 4} (Q : Law I)
    (ne : H.Nonempty) (shape : ∀ T ∈ H, Strict A T)
    (massive : ∀ T ∈ H, 1/12 ≤ mass Q T) :
    risk H Q ∅ rounds ≤ 1-eta := by
  let d := delta 12
  let s := d/8
  have dm : 0 < d ∧ d ≤ 4/5 := delta_bounds (by norm_num : (1:ℝ) ≤ 12)
  have lift (x : Word I rounds) :
      ∃ T ∈ H, missed H (∅ ∪ draws x) → panel x T = ∅ := by
    by_cases m : missed H (∅ ∪ draws x)
    · obtain ⟨T,v,w⟩ := m
      refine ⟨T,v,fun _ => eq_empty_iff_forall_notMem.mpr ?_⟩
      intro j h
      exact w _ (mem_union_right _ (mem_image_of_mem _ (mem_univ j))) (panel_in.mp h)
    · exact ⟨_,ne.choose_spec,fun p => (m p).elim⟩
  choose f good fail using lift
  let cost := fun z : Pair I rounds => value s (f z.1) z
  have lower : risk H Q ∅ rounds * price ≤ (both Q rounds).avg cost := by
    rw [both_avg,risk,← Law.avg_right]
    apply Law.avg_le
    intro x
    unfold penalty
    split
    · rename_i m
      rw [one_mul]
      refine mean_fails Q x (f x) (δ:=d) rfl dm.1 (by linarith [dm.2])
        (by norm_num : (0:ℝ) < 12) (massive _ (good x)) ?_
      rw [fail x m,card_empty,Nat.cast_zero]
      exact beta_pos 4 (by norm_num : (1:ℝ) ≤ 12)
    · rw [zero_mul]
      apply (Law.avg_const (iid rounds Q) 0).ge.trans
      apply Law.avg_le
      exact fun _ => (exp_pos _).le
  have upper : (both Q rounds).avg cost ≤ growth := by
    rw [symmetrize]
    apply Law.avg_mono
    intro z
    exact (expected_pool (s:=s) (by unfold s; linarith [dm.1])
      (by unfold s; linarith [dm.2]) H f good z).trans
      (growth_pool (d:=4) (by decide) (by norm_num : (1:ℝ) ≤ 12) H shape z)
  rw [eta,sub_sub_cancel]
  exact (le_div_iff₀ price_pos).mpr (lower.trans upper)

end
end EpsNets3D.Transversals.Ratios
