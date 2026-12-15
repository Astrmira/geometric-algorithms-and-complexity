module

public import EpsNetsAnalysis.Transversals.Proof19.GridSites

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}
variable {w : Signs.Matrix J L} {g : Frame R D T}

theorem sellers (g : Frame R D T) (i j : I) (L : ℕ) :
    dot (seller g L i) (seller g L j) = (wide T)^2 + dot (arm g i) (arm g j) := by
  simp [seller,sq]

theorem mixed (g : Frame R D T) (w : Signs.Matrix J L) (i : I) (j : J) :
    dot (seller g L i) (target g w j) = gain T * dot (g.left i) (g.right j) := by
  simp [seller,target,tip,arm]

omit [Fintype I] in
theorem targets (g : Frame R D T) (w : Signs.Matrix J L) (i j : J) :
    dot (target g w i) (target g w j) =
      (gain T)^2*dot (tip g i) (tip g j) + (weight T)^2*Signs.corr w i j := by
  simp only [target,join_dot,head_dot,zero_add,show (0:ℤ)^2=0 by decide,scale_left,scale_right,← mul_assoc,← sq]
  rfl

theorem sell_norm (a : Room I D T) (g : Frame R D T) (i : I) (L : ℕ) :
    0 < dot (seller g L i) (seller g L i) ∧ dot (seller g L i) (seller g L i) ≤ gain T := by
  rw [sellers]
  have h := (abs_le.mp (dot_bound (arm_bound (g:=g) a i) (arm_bound (g:=g) a i) a.inner)).2
  have p := a.one
  have r := pow_le_pow_right₀ p (by decide : 3 ≤ 4)
  unfold wide gain
  constructor
  · exact add_pos_of_pos_of_nonneg (by positivity) (nonneg _)
  nlinarith [show 0 ≤ T^4 by positivity]

omit [Fintype I] in
theorem buy_norm (g : Frame R D T) (w : Signs.Matrix J L) (i : J) :
    (weight T)^2*L ≤ dot (target g w i) (target g w i) := by
  rw [targets,Signs.diag]
  exact le_add_of_nonneg_left (mul_nonneg (sq_nonneg _) (nonneg _))

end
end EpsNets3D.Transversals.Hard.Grid
