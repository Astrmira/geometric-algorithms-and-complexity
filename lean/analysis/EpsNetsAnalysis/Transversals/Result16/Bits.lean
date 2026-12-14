module

public import EpsNetsAnalysis.Transversals.Fusion16.Hard
public import EpsNetsAnalysis.Transversals.Shared.Limit
public import EpsNetsAnalysis.Transversals.Polar16.Growth

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


def bits (N : ℕ) := 285*(Nat.log 2 N + 1)

def integer (P : Fin N → Space d) :=
  ∀ v i,∃ z : ℤ,P v i=z ∧ z.natAbs < 2^bits N

set_option exponentiation.threshold 300 in
theorem coordinates {P : Fin N → Space d} (q : short P ((N:ℝ)^285)) : integer P := by
  intro v i
  obtain ⟨z,e,k⟩ := q v i
  rw [e] at k
  have h : z.natAbs ≤ N^285 := by
    apply Nat.cast_le (α:=ℝ) |>.mp
    rw [Nat.cast_pow,←Int.cast_natCast,Int.natCast_natAbs,Int.cast_abs]
    exact k
  refine ⟨z,e,h.trans_lt ?_⟩
  rw [bits,mul_comm,pow_mul]
  exact Nat.pow_lt_pow_left (Nat.lt_pow_succ_log_self (by decide : 1 < 2) N) (by decide)

theorem bit_log (p : 2 ≤ N) : (bits N:ℝ) ≤ 1200*log N := by
  have n : N ≠ 0 := by omega
  have c : (2:ℝ)^(Nat.log 2 N) ≤ N := by exact_mod_cast Nat.pow_log_le_self 2 n
  have e := log_le_log (by positivity) c
  rw [log_pow] at e
  have u := log_le_log zero_lt_two (show (2:ℝ) ≤ N by exact_mod_cast p)
  unfold bits
  push_cast
  linarith only [e,u,log_two_gt_d9,
    mul_le_mul_of_nonneg_left log_two_gt_d9.le (Nat.cast_nonneg (α:=ℝ) (Nat.log 2 N))]

end
end EpsNets3D.Transversals.Navigation16
