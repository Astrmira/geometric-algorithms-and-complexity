module

public import EpsNetsAnalysis.Transversals.Window16.Allocate

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}

open Polar16 Packet Fusion16 Tower Embedding16

variable {R : Rates ξ} {u : ℕ}

namespace Run
variable (l : Run R r D N k a w)
include l


theorem lower_log :
    (1-4*ξ)*a ≤ (k:ℝ)*(R.h*R.β) := by
  have e := mul_le_mul_of_nonneg_left l.first (show 0 ≤ 1-ξ by linarith [l.tiny])
  rw [volume_log] at e
  have q := mul_le_mul_of_nonneg_left R.rate (Nat.cast_nonneg (α:=ℝ) k)
  linarith only [e,q,mul_nonneg (sq_nonneg ξ) l.apos.le]

theorem target_rate :
    (1-12*ξ)*(D/2*a)*(1+2*ξ) ≤
      (components r D:ℝ)*(k*(R.h*R.β))*(1-3*ξ) := by
  have d := principal (D:=D) l.toReadyDim.rpos l.wide
  have g := mul_le_mul d l.lower_log (mul_nonneg (by linarith [l.tiny]) l.apos.le)
    (Nat.cast_nonneg (α:=ℝ) (components r D))
  have n : 0 ≤ 1-3*ξ := by linarith [l.tiny]
  have c : (1-12*ξ)*(1+2*ξ) ≤ (1-ξ)*(1-4*ξ)*(1-3*ξ) := by
    linarith only [l.pos,mul_nonneg (sq_nonneg ξ) n,sq_nonneg ξ]
  have z := mul_le_mul_of_nonneg_right c
    (show 0 ≤ (D:ℝ)/2*a from mul_nonneg (by positivity) l.apos.le)
  linarith only [z,mul_le_mul_of_nonneg_right g n]

omit l in
theorem hpos (R : Rates ξ) : 0 < R.h := zero_lt_one.trans_le R.scale

theorem wide_vol : R.h ≤ (volume R k:ℝ) := by
  have v := mul_le_mul_of_nonneg_right positive_fee (hpos R).le
  have c := mul_le_mul_of_nonneg_right l.tiny (Nat.cast_nonneg (α:=ℝ) (volume R k))
  linarith only [v,c,l.expense,Nat.cast_nonneg (α:=ℝ) (volume R k)]

theorem semipos : 0 < R.h*(1-3*ξ) :=
  mul_pos (hpos R) (by linarith [l.tiny])

theorem priced {I : Type} [Fintype I] (q : Fintype.card I=components r D) :
    Tower.price R k I ≤ seats R D k := by
  have f : (components r D:ℝ) ≤ D := Nat.cast_le.mpr (by linarith [l.toReadyDim.card_bound])
  have t := mul_le_mul_of_nonneg_left R.cap (Nat.cast_nonneg (α:=ℝ) (components r D))
  rw [Tower.price,seats,q,volume,Nat.cast_mul,Nat.cast_mul,Nat.cast_pow]
  exact mul_le_mul_of_nonneg_right (by linarith) (by positivity)

end Run


end
end EpsNets3D.Transversals.Window16
