module

public import EpsNetsAnalysis.Transversals.GridLift.Spread

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


def height (n B : ℕ) : ℤ := 6*scale n B^2+2

theorem height_pos (n B : ℕ) : 1 < height n B := by
  unfold height;linarith [sq_nonneg (scale n B)]

theorem adjacent (h : Box P B) (a : sq (P i) (P j) ≤ 1) :
    sq (move P B i) (move P B j) < 5*scale n B^2 := by
  have b := (abs_lt.mp (distortion h i j)).2
  have f := mul_le_mul_of_nonneg_left a (show 0 ≤ scale n B^2 from sq_nonneg _)
  linarith only [b,f]

theorem distant (h : Box P B) (a : ¬sq (P i) (P j) ≤ 1) :
    7*scale n B^2 < sq (move P B i) (move P B j) := by
  have b := (abs_lt.mp (distortion h i j)).1
  have f := mul_le_mul_of_nonneg_left (show 2 ≤ sq (P i) (P j) by omega)
    (show 0 ≤ scale n B^2 from sq_nonneg _)
  linarith only [b,f]

theorem move_bound (h : Box P B) (i : Fin n) :
    |(move P B i).1| ≤ 2*scale n B*((B:ℤ)+1) ∧
    |(move P B i).2| ≤ 2*scale n B*((B:ℤ)+1) := by
  have m := scale_pos n B
  have r : label i ≤ scale n B := (label_range i).2.trans (scale_room n B).2.2.le
  unfold move mix
  dsimp only
  constructor
  · refine (abs_add_le _ _).trans ?_
    rw [abs_mul,abs_of_pos (by positivity : 0 < 2*scale n B),abs_of_nonneg (label_range i).1]
    linarith only [mul_le_mul_of_nonneg_left (h.x i) (show 0 ≤ 2*scale n B by positivity),r,m]
  rw [abs_mul,abs_of_pos (by positivity : 0 < 2*scale n B)]
  exact mul_le_mul_of_nonneg_left ((h.y i).trans (by omega)) (by positivity)

theorem radial (h : Box P B) (i : Fin n) :
    sq (move P B i) (0,0)+1 < height n B * scale n B ^ 2 := by
  have p := scale_pos n B
  obtain ⟨a,b⟩ := move_bound h i
  have ea := pow_le_pow_left₀ (abs_nonneg _) a 2
  have eb := pow_le_pow_left₀ (abs_nonneg _) b 2
  rw [sq_abs] at ea eb
  have d := pow_le_pow_left₀ (show 0 ≤ 16*((B:ℤ)+1) by positivity) (scale_ge n B) 2
  have g := mul_le_mul_of_nonneg_left d (sq_nonneg (scale n B))
  have s : 1 ≤ scale n B^2 := one_le_pow₀ (by omega)
  simp only [Lattice.sq,sub_zero,height]
  linarith only [ea,eb,g,s,sq_nonneg (scale n B ^ 2)]

end
end EpsNets3D.Transversals.GridLift
