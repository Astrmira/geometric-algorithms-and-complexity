module

public import EpsNetsAnalysis.Transversals.Addresses.Schedule
public import EpsNetsAnalysis.Transversals.LocalBall.Branch

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall

theorem decay {k m : ℕ} (h : 0 < k) (v : 64*k ≤ m) :
    256*radius m ≤ sep k := by
  have u : radius m ≤ radius k ^ 64 := by
    unfold radius
    rw [dy_pow]
    exact dy_anti (by omega)
  unfold sep
  linarith only [u,(tiny h).step (by decide : 50 < 64),pow_nonneg (tiny h).pos.le 64]

theorem sep_lt (h : 0 < k) : sep k ≤ radius k := by
  unfold sep
  linarith [(tiny h).low (by decide : 0 < 50),(tiny h).pos]

def scale (t : Tree) (n : ℕ) := radius (size t n)

variable (t : Tree) (n : ℕ)

theorem scale_pos : 0 < scale t n := (tiny (size_pos t n)).pos

theorem scale_small : scale t n ≤ 1/1024 := (tiny (size_pos t n)).small

theorem decay_first : 256*scale t 0 ≤ sep 1 :=
  decay (by decide) (by simpa using size_big t 0)

theorem decay_next : 256*scale t (n+1) ≤ sep (size t n) :=
  decay (size_pos t n) (by rw [size_next];omega)

theorem ratio : 2*scale t (n+1) ≤ scale t n := by
  have a : sep (size t n) ≤ scale t n := sep_lt (size_pos t n)
  linarith [scale_pos t (n+1),decay_next t n]

theorem scale_zero : Tendsto (scale t) atTop (𝓝 0) := by
  refine squeeze_zero (fun n => (scale_pos t n).le) (g:=fun n => (1/2 : ℝ)^n) ?_
    (tendsto_pow_atTop_nhds_zero_of_lt_one (by norm_num) (by norm_num))
  intro i
  induction i with
  | zero => rw [pow_zero];linarith [scale_small t 0]
  | succ i ih => rw [pow_succ];linarith [ratio t i]

end
end EpsNets3D.Transversals.Addresses
