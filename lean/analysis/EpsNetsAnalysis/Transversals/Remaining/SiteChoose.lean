module

public import EpsNetsAnalysis.Transversals.Remaining.SiteOpen

@[expose] public section
namespace EpsNets3D.Transversals.FreeSites
open Finset Nav
open scoped Classical
noncomputable section

open Filter Topology
variable {I : Type} {d : ℕ} {v : I → Space d} {S T : Finset I}

theorem available {U : I → Set (Space d)}
    (a : ∀ i, IsOpen (U i)) (b : ∀ i, (U i).Nonempty) (S : Finset I) :
    ∃ w : I → Space d, General w S ∧ ∀ i ∈ S, w i ∈ U i := by
  induction S using Finset.induction_on with
  | empty =>
    refine ⟨fun _ => 0,?_,by simp⟩
    intro T h _ f
    exact ⟨0, fun i p => (notMem_empty _ (h p)).elim⟩
  | insert i S n ih =>
    obtain ⟨v,h,t⟩ := ih
    obtain ⟨y,p,q⟩ := independent_new v S (a i) (b i)
    let w := Function.update v i y
    have on (j) (m : j ∈ S) : w j = v j := by
      have e : j ≠ i := by rintro rfl; contradiction
      simp [w,e]
    have at_i : w i = y := by simp [w]
    refine ⟨w,?_,?_⟩
    · intro T r l f
      have u : T.erase i ⊆ S := by
        intro k m
        obtain ⟨e,g⟩ := mem_erase.mp m
        exact (mem_insert.mp (r g)).resolve_left e
      obtain ⟨g,z⟩ := h _ u ((card_erase_le ..).trans l) f
      by_cases ti : i ∈ T
      · obtain ⟨o,j,d0⟩ := q _ u (by have k := card_erase_add_one ti;omega)
        refine ⟨g+((f i-eval g y)/eval o y) • o,fun k m => ?_⟩
        rw [eval_add,eval_smul]
        by_cases e : k = i
        · subst k
          rw [at_i,div_mul_cancel₀ _ j]
          ring
        have a0 := mem_erase.mpr ⟨e,m⟩
        rw [on k (u a0),d0 k a0,z k a0,mul_zero,add_zero]
      · rw [erase_eq_of_notMem ti] at u z
        exact ⟨g,fun k m => by rw [on k (u m),z k m]⟩
    · intro k h
      rcases mem_insert.mp h with rfl|m
      · exact at_i.symm ▸ p
      rw [on k m]
      exact t k m

end
end EpsNets3D.Transversals.FreeSites
