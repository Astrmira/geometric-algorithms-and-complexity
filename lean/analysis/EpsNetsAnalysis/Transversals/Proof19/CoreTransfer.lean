module

public import EpsNetsAnalysis.Transversals.Proof19.CoreCost

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} {R : I → J → Prop} {t : ℕ} {E : Exp I}

theorem pull_sets (i : I) : Send.pull (onlySets (J:=J)) (bit (.inl i)) = bit i := by
  ext S
  simp [Send.pull_bit,onlySets]

theorem pull_rows (j : J) : Send.pull (onlySets (I:=I)) (bit (.inr j)) = 0 := by
  ext S
  simp [Send.pull_bit,onlySets]

theorem simple_core : Send.Simple (onlySets (I:=I) (J:=J)) := by
  rintro (i|j)
  · exact .inr (.inr ⟨i,pull_sets i⟩)
  exact .inl (pull_rows j)

theorem copies_core [Nonempty J] : Send.Copies R (scheme R) onlySets := by
  rintro (i|j)
  · exact .inr ⟨Classical.arbitrary J,Sum.inl,Sum.inl_injective,pull_sets,fun _ _ => trivial⟩
  exact .inr ⟨j,Sum.inl,Sum.inl_injective,pull_sets,fun _ h => h⟩

theorem core_moment [Fintype I] [Fintype J] [Nonempty J] (h : Relax R t true E) :
    ∃ G, Relax (scheme R) t true G ∧ G cost = E cost := by
  refine ⟨_,Send.lift simple_core copies_core h,?_⟩
  rw [Send.push_cost,Fintype.sum_sum_type]
  simp only [pull_sets,pull_rows,map_zero,sum_const_zero,add_zero]
  rw [cost_sum,map_sum]

theorem single_source {D : Type} [Fintype D] [Fintype I] [Fintype J] [Nonempty J]
    (h : Solvable R) {v : Core I J → Vec D} {T : ℤ}
    (q : Clean R v) (s : ∀ i, Small (v i) T) :
    ∃ x : Core I J → Space (Fintype.card D), Whole x T ∧ Valid x ∧
      opt (Eucl x) = opt R ∧
      ∀ t E, Relax R t true E → ∃ G, Relax (Eucl x) t true G ∧ G cost = E cost := by
  refine ⟨_,whole q.distinct s,?_,?_⟩
  · intro i e
    change real (v i) = 0 at e
    have b := product (v i) (v i)
    rw [e,inner_zero_right] at b
    exact (q.positive i).ne (by exact_mod_cast b)
  rw [clean_eucl q]
  exact ⟨core_cost h,fun _ _ => core_moment⟩

end
end EpsNets3D.Transversals.Hard.Grid
