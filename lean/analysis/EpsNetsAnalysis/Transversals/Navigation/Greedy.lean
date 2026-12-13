module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable {A : I → I → Prop}

/-- 依次处理剩余目标中优先值最小的一个，每次同时去掉它能覆盖的全部目标。 -/
theorem greedy (a : ∀ i, A i i) (p : I → ℝ) (S : Finset I) :
    ∃ T ⊆ S,
      (∀ j ∈ S, ∃ i ∈ T, A i j ∧ p i ≤ p j) ∧
      (∀ i ∈ T, ∀ j ∈ T, i ≠ j → (p i ≤ p j ∧ ¬ A i j) ∨ (p j ≤ p i ∧ ¬ A j i)) := by
  induction S using Finset.strongInductionOn with
  | _ S ih =>
    rcases S.eq_empty_or_nonempty with rfl|s
    · exact ⟨∅,by simp⟩
    obtain ⟨i,v,h⟩ := exists_min_image _ p s
    let B := S.filter (fun j => ¬ A i j)
    have b : B ⊂ S := ⟨filter_subset ..,fun g => (mem_filter.mp (g v)).2 (a i)⟩
    obtain ⟨T,t,e,c⟩ := ih _ b
    have q (j : I) (g : j ∈ T) : p i ≤ p j ∧ ¬ A i j :=
      ⟨h _ (b.1 (t g)),(mem_filter.mp (t g)).2⟩
    refine ⟨insert i T,insert_subset v (t.trans b.1),?_,?_⟩
    · intro j u
      by_cases l : A i j
      · exact ⟨i,mem_insert_self ..,l,h _ u⟩
      obtain ⟨k,r,w⟩ := e j (mem_filter.mpr ⟨u,l⟩)
      exact ⟨k,mem_insert_of_mem r,w⟩
    · intro j u k r w
      rcases mem_insert.mp u with rfl|u
      · exact Or.inl (q k ((mem_insert.mp r).resolve_left w.symm))
      rcases mem_insert.mp r with he|r
      · rw [he]; exact Or.inr (q j u)
      exact c j u k r w

end
end EpsNets3D.Transversals.Nav
