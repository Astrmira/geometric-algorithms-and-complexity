module

public import EpsNetsAnalysis.Transversals.Remaining.RiskBudget

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J] {d r : ℕ} {P : Law I}
  {A : I → Test d} {H : Finset (Finset I)}

theorem below (P : Law I) (f : I → ℝ) : ∃ i, f i ≤ P.avg f := by
  have ne : (univ : Finset I).Nonempty := by
    by_contra v
    have e := P.total
    rw [not_nonempty_iff_eq_empty.mp v,sum_empty] at e
    norm_num at e
  obtain ⟨i,_,l⟩ := exists_min_image _ f ne
  exact ⟨i,(P.avg_const _).ge.trans (P.avg_le fun j => l _ (mem_univ j))⟩

def Repairable (P : Law I) (r d : ℕ) (H : Finset (Finset I)) :=
  ∃ U : Word I r → Finset I, (∀ z, Hits H (draws z ∪ U z)) ∧
    (iid r P).avg (fun z => ((U z).card:ℝ)) ≤ grain d

theorem one_job (D : 0 < d) (shape : ∀ T ∈ H, Strict A T)
    (job : H.Nonempty → ∃ a c, ∃ Q : Law I, 1 ≤ a ∧ Dominates P Q c ∧
       16*loadAt d a ≤ (r:ℝ)*c ∧ ∀ T ∈ H, 1/a ≤ mass Q T) :
    Repairable P r d H := by
  rcases H.eq_empty_or_nonempty with h|h
  · subst H
    refine ⟨fun _ => ∅,by simp [Hits],?_⟩
    simpa using (zero_le_one.trans (grain_one d))
  obtain ⟨a,c,Q,l,y,w,u⟩ := job h
  obtain ⟨limit,small⟩ := repair_estimate D l y w h shape u
  choose U size hit using fun z : Word I r => repair_draw small (draws z)
  refine ⟨U,hit,?_⟩
  apply ((iid r P).avg_le size).trans
  rw [Law.avg_mul]
  simpa only [risk,empty_union] using limit

theorem combine_jobs (F : J → Finset (Finset I))
    (h : ∀ j, Repairable P r d (F j)) :
    ∃ U : Finset I, (U.card:ℝ) ≤ r + Fintype.card J * grain d ∧ ∀ j, Hits (F j) U := by
  unfold Repairable at h
  choose V hit cap using h
  let f := fun j z => ((V j z).card:ℝ)
  obtain ⟨z,e⟩ := below (iid r P) (fun z => ∑ j, f j z)
  rw [Law.avg_sum (f:=f)] at e
  have u := e.trans (sum_le_sum fun j _ => cap j)
  rw [sum_const,card_univ,nsmul_eq_mul] at u
  refine ⟨draws z ∪ univ.biUnion (fun j => V j z),?_,?_⟩
  · have n : (draws z).card ≤ r := card_image_le.trans (by simp)
    apply (Nat.cast_le.mpr ((card_union_le ..).trans (Nat.add_le_add n card_biUnion_le))).trans
    rw [Nat.cast_add,Nat.cast_sum]
    exact add_le_add le_rfl u
  · intro j T m
    obtain ⟨i,a,b⟩ := hit j z T m
    exact ⟨i,(union_subset_union (Subset.refl _) (subset_biUnion_of_mem _ (mem_univ j))) a,b⟩

end
end EpsNets3D.Transversals.GridEntropy
