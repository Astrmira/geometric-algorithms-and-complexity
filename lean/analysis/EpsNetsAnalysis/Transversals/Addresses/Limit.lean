module

public import EpsNetsAnalysis.Transversals.Addresses.Nodes

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall

variable (x y : Bits)

theorem tail_dist (u : n ≤ m) : dist (walk x n).p (walk x m).p ≤
    6 * (scale (tree x) n - scale (tree x) m) := by
  induction m,u using Nat.le_induction with
  | base => simp
  | succ m h ih =>
    have v := move_p x m
    rw [dist_comm] at v
    linarith only [ih,dist_triangle (walk x n).p (walk x m).p (walk x (m+1)).p,
      v,ratio (tree x) m]

theorem converges : ∃ p : Space, Tendsto (fun n => (walk x n).p) atTop (𝓝 p) := by
  apply cauchySeq_tendsto_of_complete
  apply cauchySeq_of_le_tendsto_0' (fun n => 6*scale (tree x) n)
  · intro n m h
    exact (tail_dist x h).trans (by linarith [scale_pos (tree x) m])
  simpa using (scale_zero (tree x)).const_mul (6:ℝ)

def point (x : Bits) := (converges x).choose

theorem point_limit : Tendsto (fun n => (walk x n).p) atTop (𝓝 (point x)) :=
  (converges x).choose_spec

theorem point_near (n : ℕ) : dist (point x) (walk x n).p ≤ 6*scale (tree x) n := by
  rw [dist_comm]
  apply le_of_tendsto (tendsto_const_nhds.dist (point_limit x))
  filter_upwards [eventually_ge_atTop n] with m h
  exact (tail_dist x h).trans (by linarith [scale_pos (tree x) m])

theorem q_near (n : ℕ) : dist (walk x 0).q (walk x n).q ≤
    14 * (scale (tree x) 0 - scale (tree x) n) := by
  induction n with
  | zero => simp
  | succ m ih =>
    have v := move_q x m
    rw [dist_comm] at v
    linarith only [ih,dist_triangle (walk x 0).q (walk x m).q (walk x (m+1)).q,
      v,ratio (tree x) m]

theorem norm_point : ‖point x‖ ≤ 1/16 := by
  have h : dist (walk x 0).p 0 ≤ 3*radius 1 := initial.points (rootSlot (tree x))
  rw [←dist_zero_right]
  linarith [point_near x 0,h,dist_triangle (point x) (walk x 0).p 0,
    scale_small (tree x) 0,(tiny (by decide : 0 < 1)).small]

theorem pole_near (n : ℕ) : dist (walk x n).q pole ≤ 1/16 := by
  have h : dist (walk x 0).q pole ≤ 7*radius 1 := initial.moves (rootSlot (tree x))
  rw [dist_comm]
  linarith [q_near x n,h,dist_triangle pole (walk x 0).q (walk x n).q,
    dist_comm pole (walk x 0).q,scale_small (tree x) 0,scale_pos (tree x) n,
    (tiny (by decide : 0 < 1)).small]

theorem point_far (v : ¬Agree x y (offset (tree x) n)) :
    1 + 32 * scale (tree x) n ≤ dist (point y) (walk x n).q := by
  have h := point_near y n
  rw [dist_comm] at h
  linarith [walk_far v,h,dist_triangle (walk y n).p (point y) (walk x n).q,
    scale_pos (tree y) n]

theorem point_inj : Function.Injective point := by
  intro x y h
  funext i
  by_contra v
  have w : ¬Agree x y (offset (tree x) (i+1)) :=
    fun u => v (u _ (offset_ge (tree x) (i+1)))
  have a := point_far x y w
  rw [←h] at a
  let j := i+1
  have b := (walk x j).unit
  have d := dist_triangle_right (point x) (walk x j).q (walk x j).p
  linarith only [a,b,d,point_near x j,scale_pos (tree x) j]

end
end EpsNets3D.Transversals.Addresses
