module

public import EpsNetsAnalysis.Transversals.Proof19.TowerCertified

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Build
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower
variable {I J K D : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype D]
  {R : I → J → Prop} {N b k f s e m t : ℕ}

def bits (N : ℕ) := Nat.log 2 N + 1
def side (N : ℕ) := Nat.sqrt (800 * bits N) + 1
def cap (N e : ℕ) := (6400000*(N:ℤ))^e

theorem above (N : ℕ) : N < 2^bits N :=
  Nat.lt_pow_succ_log_self (by decide) N

theorem bits_pos (N : ℕ) : 0 < bits N := Nat.succ_pos _

theorem bits_le (p : 0 < N) : bits N ≤ N := Nat.log_lt_self _ p.ne'

theorem pair {a b : ℕ} (x : a ≤ N) (y : b ≤ N) : a*b < 2^(2*bits N) := by
  rw [two_mul,pow_add]
  exact Nat.mul_lt_mul_of_lt_of_lt (x.trans_lt (above N)) (y.trans_lt (above N))

theorem large (N : ℕ) : 400*(2*bits N) ≤ side N ^ 2 := by
  rw [←mul_assoc]
  exact (Nat.lt_succ_sqrt' (800*bits N)).le

theorem short (N : ℕ) : side N ^ 2 ≤ 3200*bits N := by
  have a := Nat.sqrt_le (800*bits N)
  have b := bits_pos N
  unfold side
  nlinarith [sq_nonneg (Nat.sqrt (800*bits N)-1 : ℤ)]

theorem side_pos (N : ℕ) : 0 < side N := Nat.succ_pos _

theorem scale_pos (p : 0 < N) (e : ℕ) : 1 ≤ cap N e :=
  one_le_pow₀ (by omega)

theorem bit_bound (p : 0 < N) (e : ℕ) :
    cap N e ≤ (2:ℤ)^((23+bits N)*e) := by
  rw [pow_mul]
  apply pow_le_pow_left₀ (by positivity)
  rw [pow_add]
  have u : (N:ℤ) < 2^bits N := by exact_mod_cast above N
  norm_num
  omega

end
end EpsNets3D.Transversals.Hard.Build
