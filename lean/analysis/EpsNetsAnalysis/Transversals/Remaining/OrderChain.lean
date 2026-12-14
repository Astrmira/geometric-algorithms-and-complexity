module

public import EpsNetsAnalysis.Transversals.Remaining.IndexChain

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R : ℕ}

theorem link_order (i j u : Fin R) (a : delta i j < delta u j) :
    diff (link i) (link j) < diff (link u) (link j) := by
  have e : (delta i j:ℤ)^2 + 1 ≤ (delta u j:ℤ)^2 := by
    have t : (delta i j:ℤ)^2 < (delta u j:ℤ)^2 := by
      exact_mod_cast Nat.pow_lt_pow_left a (by decide : 2 ≠ 0)
    omega
  have r : 0 < R := Nat.zero_lt_of_lt i.isLt
  apply lt_of_le_of_lt (link_bounds i j).2
  refine lt_of_lt_of_le ?_ (link_bounds u j).1
  unfold lower power
  linarith only [mul_le_mul_of_nonneg_left e (show 0 ≤ (R:ℤ)^4 by positivity),
    show 0 < (R:ℤ)^4 by positivity]

theorem scale_order {a b c d V : ℤ} (v : 0 ≤ V) (m : a < b)
    (g : c ≤ 4*V) (t : 0 ≤ d) :
    (1+4*V)^2*a + c < (1+4*V)^2*b + d := by
  have r : 4*V < (1+4*V)^2 := by nlinarith [_root_.sq_nonneg V]
  linarith only [g,t,r,mul_le_mul_of_nonneg_left (show a+1 ≤ b by omega) (_root_.sq_nonneg (1+4*V))]

theorem far_zero (J : Type) [Fintype J] (x : Vec J) : diff x 0 = sq x := by
  rw [diff,sub_zero]

end
end EpsNets3D.Transversals.Parametric
