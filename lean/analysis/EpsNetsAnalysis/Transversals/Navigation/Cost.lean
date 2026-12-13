module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable [Fintype I]

theorem Feasible.solvable (a : Feasible R w) : Solvable R := by
  intro j
  by_contra! n
  have h := a.hit j
  norm_num [load,n] at h

theorem Feasible.weight_gt_one [Nonempty I] (a : Feasible R w)
    (p : ∀ i, 0 < w i) (q : 2 ≤ opt R) : 1 < ∑ i, w i := by
  obtain ⟨i⟩ := ‹Nonempty I›
  have h : ¬ Cover R {i} := fun b => by have := b.opt_le; rw [card_singleton] at this;omega
  unfold Cover at h
  push Not at h
  obtain ⟨j,c⟩ := h
  have e : ¬ R i j := c i (mem_singleton_self _)
  have b : load R w j ≤ ∑ k ∈ univ.erase i, w k := by
    apply sum_le_sum_of_subset_of_nonneg _ (fun k _ _ => a.lo k)
    intro k o
    refine mem_erase.mpr ⟨?_,mem_univ _⟩
    rintro rfl
    exact e (mem_filter.mp o).2
  rw [sum_erase_eq_sub (mem_univ _)] at b
  linarith [a.hit j,p i]

theorem Feasible.bound_cost (a : Feasible R w)
    (bound : ∀ v, Feasible R v → (opt R:ℝ) ≤ B * ∑ i,v i) : (opt R:ℝ) ≤ B*lp R := by
  obtain ⟨v,b,e⟩ := a.solvable.optimal
  rw [←e]
  exact bound v b

theorem Solvable.gap [Nonempty J] (s : Solvable R)
    (b : ∀ v, Feasible R v → (opt R:ℝ) ≤ B * ∑ i,v i) : Nav.gap R ≤ B := by
  obtain ⟨v,w,e⟩ := s.optimal
  rw [Nav.gap,div_le_iff₀ (lt_of_lt_of_le zero_lt_one s.one),←e]
  exact b v w

end
end EpsNets3D.Transversals.Nav
