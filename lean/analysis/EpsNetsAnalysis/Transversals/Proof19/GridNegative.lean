module

public import EpsNetsAnalysis.Transversals.Proof19.GridPositive

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}
variable {w : Signs.Matrix J L} {g : Frame R D T}

theorem target_seller (a : Room I D T) (g : Frame R D T) (w : Signs.Matrix J L)
    (l : 0 < L) (i : I) (j : J) :
    2*dot (target g w j) (seller g L i) < dot (target g w j) (target g w j) := by
  rw [comm,mixed]
  apply lt_of_lt_of_le _ (buy_norm g w j)
  have r := (abs_le.mp (dot_bound (g.left_le i) (g.right_le j)
    (by have := a.dim;omega))).2
  have p := a.one
  have z : 1 ≤ gain T := by
    unfold gain
    linarith [one_le_pow₀ (n:=4) p]
  have s : gain T ≤ (gain T)^2 := by nlinarith
  apply lt_trans _ (gain_bound p l)
  have q := mul_le_mul_of_nonneg_left r (by omega : 0 ≤ gain T)
  have y := mul_le_mul_of_nonneg_right s (show 0 ≤ T^3 by positivity)
  linarith [show 0 < T^3 by positivity,mul_pos (by omega : 0 < gain T) (by positivity : 0 < T^3)]

theorem target_pair (a : Room I D T) (g : Frame R D T) (c : Signs.Sparse w)
    (l : 0 < L) {i j : J} (b : i ≠ j) :
    2*dot (target g w i) (target g w j) < dot (target g w i) (target g w i) := by
  apply lt_of_lt_of_le _ (buy_norm g w i)
  rw [targets]
  have p := a.one
  have y := (abs_le.mp (dot_bound (tip_bound (g:=g) (by omega) i)
    (tip_bound (g:=g) (by omega) j) a.inner)).2
  have r := mul_le_mul_of_nonneg_left y (sq_nonneg (gain T))
  have u := mul_le_mul_of_nonneg_left (c i j b).le (sq_nonneg (weight T))
  have := gain_bound p l
  linarith [show 0 ≤ (weight T)^2 * (L:ℤ) by positivity]

end
end EpsNets3D.Transversals.Hard.Grid
