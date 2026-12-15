module

public import EpsNetsAnalysis.Transversals.Lattice.Weights

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph
namespace Physical

variable {I : Type} [Fintype I] {d : I → I → ℝ} {R : Finset (Finset (I × I))}

/-- 只保留有序编码所确定的上三角中的一份变量，求和时每条边只有一次贡献。 -/
def canonical (j : I × I) : Prop := Fintype.equivFin I j.1 < Fintype.equivFin I j.2

structure Feasible (d : I → I → ℝ) (w : I × I → ℝ) : Prop where
  pos : ∀ j, 0 ≤ w j
  bound : ∀ j, w j ≤ 1
  zero : ∀ j, ¬canonical j → w j = 0
  cover : ∀ s t, t ≠ s → 1 ≤ ∑ j ∈ row d s t, w j

def costs (d : I → I → ℝ) : Set ℝ :=
  {c | ∃ w, Feasible d w ∧ c = ∑ j, w j}

theorem row_key {s t : I} {j : I × I} (m : j ∈ row d s t) : canonical j := by
  obtain ⟨u,g,rfl⟩ := mem_image.mp m
  have cmp := (mem_filter.mp g).2
  have ne : s ≠ u := by rintro rfl; exact lt_irrefl _ cmp
  have h := (Fintype.equivFin I).injective.ne ne
  unfold key canonical
  split
  · assumption
  · exact lt_of_le_of_ne (not_lt.mp (by assumption)) (Ne.symm h)

theorem fixed {w : I × I → ℝ} (h : Feasible d w) (j : I × I)
    (m : j ∈ edges (forced d)) : w j = 1 := by
  have one (s t : I) (near : close d s t) : w (key s t) = 1 := by
    have sub : row d s t ⊆ {key s t} := by
      intro i hi
      obtain ⟨u,hu,rfl⟩ := mem_image.mp hi
      have e : u = t := by
        by_contra n
        exact (mem_filter.mp hu).2.not_ge (near.2 u n)
      simp [e]
    have up := (h.cover s t near.1.symm).trans
      (sum_le_sum_of_subset_of_nonneg sub (fun k _ _ => h.pos k))
    rw [sum_singleton] at up
    exact le_antisymm (h.bound _) up
  obtain ⟨s,t⟩ := j
  simp only [edges,arcs,mem_filter,mem_univ,true_and] at m
  rw [← show key s t = (s,t) from ite_eq_left m.2]
  rcases forced_iff.mp m.1 with a|a
  · exact one _ _ a
  · rw [swap]
    exact one _ _ a

namespace Reduction

theorem split_cost (red : Reduction d R) {w : I × I → ℝ} (h : Feasible d w) :
    ∃ x : I × I → ℝ, (∀ j, 0 ≤ x j) ∧ Covered R x ∧
      (cost (forced d) : ℝ) + (∑ j, x j) = ∑ j, w j := by
  let M := edges (forced d)
  let x := fun j => if j ∈ M then (0 : ℝ) else w j
  refine ⟨x,?_,?_,?_⟩
  · intro j
    unfold x
    split
    · exact le_rfl
    · exact h.pos _
  · intro r m
    have eq : ∑ j ∈ r, x j = ∑ j ∈ r, w j :=
      sum_congr rfl fun _ n => ite_eq_right (disjoint_left.mp (red.fresh _ m) n)
    rw [eq]
    obtain ⟨s,t,ne,rfl⟩ := red.original _ m
    exact h.cover s t ne
  rw [← count, ← Cell.indicator, ← sum_add_distrib]
  refine sum_congr rfl fun j _ => ?_
  by_cases t : j ∈ M
  · exact (show Cell.val M j + x j = w j by simp [x,Cell.val,t,fixed h _ t])
  · exact (show Cell.val M j + x j = w j by simp [x,Cell.val,t])

/-- 限制到标准列并截去超过一的值，单位覆盖仍成立。 -/
theorem truncate (w : I × I → ℝ) (pos : ∀ j, 0 ≤ w j)
    (cover : ∀ s t, t ≠ s → 1 ≤ ∑ j ∈ row d s t, w j) :
    ∃ c ∈ costs d, c ≤ ∑ j, w j := by
  let x := fun j => if canonical j then min 1 (w j) else 0
  have pn (j) : 0 ≤ x j := by
    unfold x
    split
    · exact le_min zero_le_one (pos j)
    · exact le_rfl
  refine ⟨∑ j, x j, ⟨x, ⟨pn,?_,?_,?_⟩,rfl⟩,?_⟩
  · intro j
    unfold x
    split
    · exact min_le_left _ _
    · exact zero_le_one
  · exact fun _ n => ite_eq_right n
  · intro s t ne
    by_cases a : ∃ j ∈ row d s t, 1 ≤ w j
    · obtain ⟨j,m,eq⟩ := a
      have hj : x j = 1 := by simp [x,row_key m,min_eq_left eq]
      exact hj.ge.trans (single_le_sum (f:=x) (fun k _ => pn k) m)
    push Not at a
    exact (cover s t ne).trans_eq (sum_congr rfl fun j m => by
      simp [x,row_key m,min_eq_right (a j m).le])
  · refine sum_le_sum fun j _ => ?_
    unfold x
    split
    · exact min_le_right _ _
    · exact pos j

theorem lift_cost (red : Reduction d R) {x : I × I → ℝ} (pos : ∀ j, 0 ≤ x j)
    (h : Covered R x) :
    ∃ c ∈ costs d, c ≤ (cost (forced d) : ℝ) + ∑ j, x j := by
  rw [← count, ← Cell.indicator, ← sum_add_distrib]
  let M := edges (forced d)
  apply truncate _ (fun j => add_nonneg (Cell.val_nonneg M j) (pos j))
  intro s t ne
  rcases red.sufficient s t ne with ⟨j,m,g⟩ | ⟨r,m,sub⟩
  · have p : Cell.val M j = 1 := ite_eq_left g
    exact (p.ge.trans (le_add_of_nonneg_right (pos _))).trans
      (single_le_sum (f := fun i => Cell.val M i + x i)
        (fun i _ => add_nonneg (Cell.val_nonneg _ _) (pos _)) m)
  · rw [sum_add_distrib]
    exact (h r m).trans ((sum_le_sum_of_subset_of_nonneg sub
      (fun j _ _ => pos j)).trans (le_add_of_nonneg_left
        (sum_nonneg fun j _ => Cell.val_nonneg _ _)))

end Reduction
end Physical

end
end EpsNets3D.Transversals.Lattice
