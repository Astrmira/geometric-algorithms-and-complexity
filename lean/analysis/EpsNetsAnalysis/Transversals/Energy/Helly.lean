module

public import EpsNetsAnalysis.Transversals.Energy.Boundary
public import EpsNetsAnalysis.Transversals.Energy.Exterior
public import Mathlib.Analysis.InnerProductSpace.Dual

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [FiniteDimensional ℝ H]

theorem private_center (h : (0:H) ∉ convexHull ℝ (P:Set H)) :
    ∃ y, ∀ j ∈ P,edge j y := by
  rcases P.eq_empty_or_nonempty with a|a
  · exact ⟨0,by simp [a]⟩
  obtain ⟨f,t,u,l⟩ := geometric_hahn_banach_point_closed (convex_convexHull ..)
    ((finite_toSet P).isCompact_convexHull ℝ).isClosed h
  rw [map_zero] at u
  let : CompleteSpace H := FiniteDimensional.completeSpace ℝ H
  obtain ⟨y,rfl⟩ := (InnerProductSpace.toDual ℝ H).surjective f
  obtain ⟨i,_,q⟩ := exists_max_image P (fun i => ‖i‖^2) a
  let c := (‖i‖^2+1)/t
  have g : 0 < c := by unfold c;positivity
  refine ⟨c • y,fun j v => ?_⟩
  have d : t < inner ℝ y j := l _ (subset_convexHull ℝ _ v)
  have z : c*t = ‖i‖^2+1 := div_mul_cancel₀ _ u.ne'
  rw [edge,real_inner_smul_right,real_inner_comm]
  linarith [mul_lt_mul_of_pos_left d g,q j v,sq_nonneg ‖i‖]

theorem Common.center (h : Common P) (d : 2 ≤ finrank ℝ H) (v : ∀ i ∈ P,i ≠ 0) :
    ∃ x ∈ convexHull ℝ (P:Set H),∀ j ∈ P,edge j x := by
  let F (i : H) := if i=0 then convexHull ℝ (P:Set H) else {y | edge i y}
  have g : ∀ i ∈ insert 0 P,Convex ℝ (F i) := by
    intro i _
    unfold F
    split
    · exact convex_convexHull ..
    have t : {y | edge i y} = {y | ‖i‖^2/2 < (innerSL ℝ i).toLinearMap y} := by
      ext y
      change 2*inner ℝ i y > ‖i‖^2 ↔ ‖i‖^2/2 < inner ℝ i y
      constructor <;> intro <;> linarith
    rw [t]
    exact convex_halfSpace_gt (innerSL ℝ i).toLinearMap.isLinear _
  have t : (⋂ i ∈ insert 0 P,F i).Nonempty := by
    apply Convex.helly_theorem' g
    intro A s n
    have u : A.erase 0 ⊆ P := (erase_subset_erase _ s).trans (erase_insert_subset ..)
    by_cases e : 0 ∈ A
    · obtain ⟨y,b,m⟩ := h _ u (by rw [card_erase_of_mem e];omega)
      refine ⟨y,Set.mem_iInter₂.mpr fun j w => ?_⟩
      unfold F
      split
      · exact subset_convexHull ℝ _ b
      next k => exact m _ (mem_erase.mpr ⟨k,w⟩)
    obtain ⟨y,b⟩ := private_center (h.outside d v)
    refine ⟨y,Set.mem_iInter₂.mpr fun j w => ?_⟩
    have k : j ≠ 0 := fun l => e (l ▸ w)
    unfold F
    rw [ite_eq_right k]
    exact b j (u (mem_erase.mpr ⟨k,w⟩))
  obtain ⟨y,b⟩ := t
  have w := Set.mem_iInter₂.mp b
  refine ⟨y,by simpa [F] using w 0 (mem_insert_self ..),fun j m => ?_⟩
  simpa [F,v j m] using w j (mem_insert_of_mem m)

theorem Common.small (h : Common P) (d : 2 ≤ finrank ℝ H) (v : ∀ i ∈ P,i ≠ 0) :
    ∃ A ⊆ P, A.card ≤ finrank ℝ H ∧ hits A P := by
  obtain ⟨x,e,g⟩ := h.center d v
  exact boundary e g

end
end EpsNets3D.Transversals.Energy
