module

public import EpsNetsAnalysis.Transversals.Circle.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable [Fintype I] {x : I → ℝ}

structure Cycle (f : I → I) (S : Finset I) : Prop where
  ne : S.Nonempty
  perm : S.image f = S

variable {f : I → I} {g : I → ℝ}

theorem cycle [Nonempty I] (f : I → I) : ∃ S, Cycle f S := by
  let U := univ.powerset.filter fun T : Finset I => T.Nonempty ∧ T.image f ⊆ T
  obtain ⟨S,p,c⟩ := exists_min_image U card
    ⟨univ,mem_filter.mpr ⟨mem_powerset.mpr (Subset.refl _),univ_nonempty,subset_univ _⟩⟩
  obtain ⟨_,u,w⟩ := mem_filter.mp p
  exact ⟨S,u,eq_of_subset_of_card_le w (c _ (mem_filter.mpr
    ⟨mem_powerset.mpr (subset_univ _),u.image _,image_subset_image w⟩))⟩

omit [Fintype I] in
theorem Cycle.stable (v : Cycle f S) (g : I → ℝ) : ∑ i ∈ S,g (f i) = ∑ i ∈ S,g i := by
  have t : Set.InjOn f ↑S := card_image_iff.mp (by rw [v.perm])
  exact (sum_image (f:=g) t).symm.trans (by rw [v.perm])

omit [Fintype I] in
theorem Cycle.average (v : Cycle f S) (p : I → ℝ) (u : Chart p) (y : I) :
    6*((S.filter (fun i => arc (p i) (p y) < arc (p i) (p (f i)))).card:ℝ) =
    ∑ i ∈ S, arc (p i) (p (f i)) := by
  rw [←sum_boole,mul_sum]
  have t := v.stable (fun i => arc (p i) (p y))
  change ∑ i ∈ S, arc (p (f i)) (p y) = ∑ i ∈ S, arc (p i) (p y) at t
  calc
    _ = ∑ i ∈ S, (arc (p i) (p (f i)) + arc (p (f i)) (p y) - arc (p i) (p y)) :=
      sum_congr rfl fun i _ => arc_count (u _ _) (u _ _) (u _ _)
    _ = _ := by rw [sum_sub_distrib,sum_add_distrib,t,add_sub_cancel_right]

end
end EpsNets3D.Transversals.Circle
