module

public import EpsNetsAnalysis.Transversals.Window16.Words

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}


def seats (R : Rates ξ) (D k : ℕ) := D * (volume R k*k)
def parts (r D : ℕ) := D * labels D (4*r*2)
def pool (r D : ℕ) := parts r D + labels D (4*r*2)

theorem label_pos (D n : ℕ) : 0 < labels D n := by unfold labels;positivity

namespace Run
variable (l : Run R r D N k a w)
include l

theorem kpos : 0 < k := by linarith [l.width]
theorem apos : 0 < a := by linarith [l.enough]
theorem dpos : 0 < (D:ℝ) := by linarith [l.toReadyDim.realD]
theorem npos : 0 < (N:ℝ) := Nat.cast_pos.mpr (by linarith [l.points])
theorem seats_pos : 0 < seats R D k :=
  Nat.mul_pos l.toReadyDim.posD (Nat.mul_pos (volume_pos ..) l.kpos)
theorem parts_pos : 0 < parts r D := Nat.mul_pos l.toReadyDim.posD (label_pos ..)
theorem pool_pos : 0 < pool r D := Nat.add_pos_left l.parts_pos _

theorem ksmall : (k:ℝ) ≤ 4*D := by
  have x := (l.angles.trans (exponential_cap l.toReadyDim.posD)).trans
    (mul_le_mul_of_nonneg_left (log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 3)) l.dpos.le)
  have t := l.last
  rw [volume_log] at t
  linarith only [t,x,l.long,mul_le_mul_of_nonneg_left (radix_min R) (Nat.cast_nonneg (α:=ℝ) k)]

theorem seats_log : log (seats R D k) ≤ 3*log D+log (volume R k) := by
  have x := l.dpos
  have u : (0:ℝ) < volume R k := Nat.cast_pos.mpr (volume_pos R k)
  have t : (0:ℝ) < k := Nat.cast_pos.mpr l.kpos
  rw [seats,Nat.cast_mul,Nat.cast_mul,log_mul x.ne' (by positivity),log_mul u.ne' t.ne']
  have z := log_le_log t l.ksmall
  rw [log_mul (by norm_num) x.ne'] at z
  linarith only [z,log_le_log (by norm_num : (0:ℝ)<4) (show 4 ≤ (D:ℝ) by linarith [l.toReadyDim.realD])]

theorem pool_log : log (pool r D)+6*log D ≤ ξ*(cutoff r*D) := by
  have x := l.dpos
  have u : pool r D=(D+1)*(2*D^150+1)^(4*r*2) := by
    unfold pool parts labels
    ring
  rw [u,Nat.cast_mul,Nat.cast_add,Nat.cast_one,log_mul (by positivity) (by positivity),
    Nat.cast_pow,log_pow]
  push_cast
  simpa using l.toReadyDim.weight

theorem ample : D ≤ N := by
  have q := log_le_sub_one_of_pos l.dpos
  have t : log D ≤ log N := by
    linarith only [l.size,q,mul_le_mul_of_nonneg_left l.enough l.dpos.le,l.dpos]
  exact Nat.cast_le.mp ((log_le_log_iff l.dpos l.npos).mp t)

theorem scalar : (D:ℝ)^150 ≤ N := by
  apply (log_le_log_iff (pow_pos l.dpos _) l.npos).mp
  rw [log_pow]
  norm_num
  linarith only [l.size,log_le_sub_one_of_pos l.dpos,mul_le_mul_of_nonneg_left l.enough l.dpos.le]

theorem smaller : R.b^k ≤ N := by
  have b : 0 < R.b := zero_lt_one.trans_le R.wide
  apply (log_le_log_iff (pow_pos b _) l.npos).mp
  rw [log_pow]
  have y := l.last
  rw [volume_log] at y
  have a : (k:ℝ) ≤ 2*a := by
    linarith only [l.long,y,mul_le_mul_of_nonneg_left (radix_min R) (Nat.cast_nonneg (α:=ℝ) k)]
  linarith only [l.size,mul_le_mul_of_nonneg_left l.coeff (Nat.cast_nonneg (α:=ℝ) k),
    mul_le_mul_of_nonneg_left a l.dpos.le]

end Run


end
end EpsNets3D.Transversals.Window16
