module

public import EpsNetsAnalysis.Transversals.Navigation.Kiss

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x : I → H} {u v : H}

variable [Fintype I]

structure Sweep (x : I → H) (S : Finset I) : Prop where
  near : ∀ j, ∃ i ∈ S, Eucl x i j ∧ ‖x i‖ ≤ ‖x j‖
  far : ∀ i ∈ S, ∀ j ∈ S, i ≠ j → 1 ≤ dist (axis (x i)) (axis (x j)) ∧
    (dist (axis (x i)) (axis (x j)) = 1 → ‖x i‖ = ‖x j‖)

theorem Valid.sweep (a : Valid x) : ∃ S, Sweep x S := by
  obtain ⟨S,_,h,v⟩ := greedy (A:=Eucl x) (fun i => edge_self (a i)) (fun i => ‖x i‖) univ
  refine ⟨S,fun j => h j (mem_univ _),?_⟩
  intro i b j c n
  rcases v i b j c n with ⟨e,o⟩|⟨e,o⟩
  · exact axis_far (a _) (a _) e o
  rw [dist_comm,eq_comm (a:=‖x i‖)]
  exact axis_far (a _) (a _) e o

omit [Fintype I] in
theorem Sweep.cover (s : Sweep x S) : Cover (Eucl x) S := by
  intro j
  obtain ⟨i,m,v,_⟩ := s.near j
  exact ⟨i,m,v⟩

omit [Fintype I] in
theorem Sweep.inj (s : Sweep x S) : Set.InjOn (axis ∘ x) ↑S := by
  intro i v j w e
  by_contra a
  have h := (s.far i v j w a).1
  change axis (x i) = axis (x j) at e
  rw [e,dist_self] at h
  norm_num at h

omit [Fintype I] in
theorem Sweep.positions (s : Sweep x S) (a : Valid x) :
    Spherical (S.image (axis ∘ x)) := by
  constructor
  · intro u g
    obtain ⟨i,_,rfl⟩ := mem_image.mp g
    exact axis_norm (a i)
  intro u g v h n
  obtain ⟨i,p,rfl⟩ := mem_image.mp g
  obtain ⟨j,q,rfl⟩ := mem_image.mp h
  exact (s.far i p j q (fun e => n (congrArg _ e))).1

theorem Valid.kissing [FiniteDimensional ℝ H] (a : Valid x) :
    opt (Eucl x) ≤ kiss H := by
  obtain ⟨S,h⟩ := a.sweep
  have b := (h.positions a).le
  rw [card_image_of_injOn h.inj] at b
  exact h.cover.opt_le.trans b

theorem Valid.gap_le [FiniteDimensional ℝ H] [Nonempty I] (a : Valid x) :
    gap (Eucl x) ≤ kiss H := by
  apply le_trans (div_le_self (Nat.cast_nonneg _) a.solvable.one)
  exact Nat.cast_le.mpr a.kissing

end
end EpsNets3D.Transversals.Nav
