module

public import EpsNetsAnalysis.Transversals.Proof19.GridProducts

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}
variable {w : Signs.Matrix J L} {g : Frame R D T}

theorem sellers_see (a : Room I D T) (g : Frame R D T) (i j : I) (L : ℕ) :
    dot (seller g L i) (seller g L i) < 2*dot (seller g L i) (seller g L j) := by
  apply lt_of_le_of_lt (sell_norm a g i L).2
  have h := (abs_le.mp (dot_bound (arm_bound (g:=g) a i) (arm_bound (g:=g) a j) a.inner)).1
  rw [sellers]
  have p := a.one
  have r := pow_le_pow_right₀ p (by decide : 3 ≤ 4)
  unfold wide gain
  linarith [show 0 < T^4 by positivity]

theorem seller_target (a : Room I D T) (g : Frame R D T) (w : Signs.Matrix J L) (i : I) (j : J) :
    (R i j → dot (seller g L i) (seller g L i) < 2*dot (seller g L i) (target g w j)) ∧
    (¬R i j → 2*dot (seller g L i) (target g w j) < dot (seller g L i) (seller g L i)) := by
  rw [mixed,g.sign i j]
  obtain ⟨r,z⟩ := sell_norm a g i L
  have p := r.trans_le z
  constructor
  · intro b
    have := mul_le_mul_of_nonneg_left (show 1 ≤ dot (g.left i) (g.right j) from b) p.le
    linarith
  intro b
  have := mul_nonpos_of_nonneg_of_nonpos p.le (not_lt.mp b)
  linarith

theorem gain_bound (p : 1 ≤ T) (l : 0 < L) :
    10*(gain T)^2*T^3 < (weight T)^2 * L := by
  have y := pow_le_pow_right₀ p (by decide : 11 ≤ 12)
  have x : 1 ≤ (L:ℤ) := by omega
  apply lt_of_lt_of_le _ (le_mul_of_one_le_right (sq_nonneg _) x)
  unfold gain weight
  linarith [show 0 < T^12 by positivity]

end
end EpsNets3D.Transversals.Hard.Grid
