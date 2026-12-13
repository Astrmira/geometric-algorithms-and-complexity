module

public import EpsNetsAnalysis.Transversals.Slots.Expansion

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I U : Type} [Fintype I] [Fintype U] {R : I → I → Prop} {W : U → U → Prop}
  {π : U → I} {i : I} {u v : U} {D M m n t k B : ℕ} {a : I → ℕ} {c : Bool}

variable (g : Expansion R W π)

theorem fibre_load (π : U → I) (w : U → ℝ) (i : I) (R : I → I → Prop) :
    load R (fun j => ∑ u ∈ fibre π j,w u) i = ∑ u ∈ univ.filter (fun u => R (π u) i),w u := by
  rw [load]
  simp only [fibre,sum_filter,ite_sum_zero]
  rw [sum_comm]
  exact sum_congr rfl fun u _ => by
    rw [sum_eq_single_of_mem (π u) (mem_univ _) (fun j _ e => by simp [Ne.symm e])]
    simp

theorem capOne {x : I → ℝ} (h : ∀ i,0 ≤ x i) (w : ∀ i,1 ≤ load R x i) :
    Feasible R (fun i => min 1 (x i)) := by
  refine ⟨fun i => le_min zero_le_one (h _),fun i => min_le_left ..,fun i => ?_⟩
  by_cases b : ∃ j ∈ req R i,1 ≤ x j
  · obtain ⟨j,q,l⟩ := b
    have a := single_le_sum (f:=fun j => min (1:ℝ) (x j))
      (fun i _ => le_min zero_le_one (h _)) q
    rw [min_eq_left l] at a
    exact a
  apply (w i).trans
  apply sum_le_sum
  intro j z
  rw [min_eq_right (le_of_not_ge (fun t => b ⟨j,z,t⟩))]

include g
theorem Expansion.lo (s : Solvable R) : lp R ≤ lp W := by
  obtain ⟨w,h,e⟩ := (g.solves s).optimal
  let x := fun i => ∑ u ∈ fibre π i,w u
  have b : ∀ i,1 ≤ load R x i := by
    intro i
    obtain ⟨u,_,p⟩ := g.core i
    unfold x
    rw [fibre_load]
    apply (h.hit u).trans
    exact sum_le_sum_of_subset_of_nonneg (fun {v} h => mem_filter.mpr ⟨mem_univ _,p v (mem_req.mp h)⟩)
      (fun v _ _ => h.lo v)
  have q := (capOne (fun i => sum_nonneg (fun j _ => h.lo j)) b).lp_le
  rw [←e,←fibre_sum π]
  exact q.trans (sum_le_sum fun i _ => min_le_right ..)

theorem Expansion.hi (s : Solvable R) : lp W ≤ lp R := by
  obtain ⟨w,h,e⟩ := s.optimal
  obtain ⟨f,t,_⟩ := g.section_map
  let x := fun u => if f (π u)=u then w (π u) else 0
  have a : ∀ i, ∑ u ∈ fibre π i,x u = w i := by
    intro i
    rw [sum_eq_single_of_mem (f i) (by simp [fibre,t i])]
    · simp [x,t i]
    intro u b n
    have q := (mem_filter.mp b).2
    simp [x,q,n.symm]
  have l (u) : 0 ≤ x u := by unfold x;split;exact h.lo _;exact le_rfl
  have r : Feasible W x := by
    refine ⟨l,fun i => ?_,fun u => ?_⟩
    · unfold x;split;exact h.hi _;exact zero_le_one
    have q := fibre_load π x (π u) R
    simp only [a] at q
    apply (h.hit (π u)).trans
    rw [q]
    exact sum_le_sum_of_subset_of_nonneg (fun {v} h => mem_req.mpr (g.forward v _ (mem_filter.mp h).2))
      (fun i _ _ => l i)
  have k := r.lp_le
  rw [←fibre_sum π] at k
  simpa only [a,e] using k

theorem Expansion.same_lp (s : Solvable R) : lp W=lp R := (g.hi s).antisymm (g.lo s)

end
end EpsNets3D.Transversals.Rank
