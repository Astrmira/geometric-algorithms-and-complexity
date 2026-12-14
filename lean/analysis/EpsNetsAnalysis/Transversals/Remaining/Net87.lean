module

public import EpsNetsAnalysis.Transversals.Remaining.Exclusions

@[expose] public section
namespace EpsNets3D.Transversals.RadonGrid
open FiniteBallTables Finset
open scoped Classical

theorem card : (sites grid).card = 135 := (card_sites roster.1).trans roster.2.1

theorem transversal :
    selected grid keep ⊆ sites grid ∧ (selected grid keep).card = 87 ∧
    ∀ B : ContinuousBall3 ℝ, 3 ≤ ((sites grid).filter B.contains).card →
      ∃ x ∈ selected grid keep, B.contains x := by
  obtain ⟨_,_,sn,sl,fl,sub,split⟩ := roster
  refine ⟨?_,(card_sites sn).trans sl, sound valid exhaustion.2 ?_ fl⟩
  · intro x hx
    obtain ⟨p,hp,rfl⟩ := mem_image.mp hx
    have h := List.all_eq_true.mp sub p (List.mem_toFinset.mp hp)
    exact mem_image.mpr ⟨p,List.mem_toFinset.mpr (List.contains_iff_mem.mp h),rfl⟩
  · intro p hp
    have h := List.all_eq_true.mp split p hp
    simpa only [Bool.or_eq_true,List.contains_iff_mem] using h

/-- 在指定整数样本上，所给的 87 个站点命中所有至少包含三点的实开球。 -/
theorem upper :
    (sites grid).card = 135 ∧
    ∃ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites grid) S ∧
      S.card = 87 := by
  refine ⟨card, selected grid keep, ⟨transversal.1,?_⟩,transversal.2.1⟩
  intro B h
  rw [card] at h
  apply transversal.2.2
  rw [show (1:ℝ) / 45 * (135:ℕ) = 3 by norm_num] at h
  exact_mod_cast h

end EpsNets3D.Transversals.RadonGrid
