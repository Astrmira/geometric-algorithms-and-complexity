module

public import EpsNetsAnalysis.Transversals.Window16.Count
public import EpsNetsAnalysis.Transversals.Window16.Rate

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


variable (t : Stock ξ D h j a)
include t

theorem pay_one : 1 ≤ Tower.frac R k (Fin j) := by
  rw [Tower.frac,Fintype.card_fin,le_div_iff₀ l.semipos,one_mul]
  have m : (volume R k:ℝ) ≤ j*(volume R k:ℝ) :=
    le_mul_of_one_le_left (Nat.cast_nonneg _) t.jr
  rw [volume,Nat.cast_pow] at m
  have x := l.wide_vol
  rw [volume,Nat.cast_pow] at x
  linarith only [m,x,mul_pos (hpos R) l.pos]

theorem fee_bound :
    (Tower.frac R k (Fin j)+fee)*(R.h*(1-3*ξ)) ≤ (1+2*ξ)*h*volume R k := by
  rw [Tower.frac,Fintype.card_fin,add_mul,div_mul_cancel₀ _ l.semipos.ne']
  have c : (1:ℝ) ≤ h := by exact_mod_cast t.bought
  have u := mul_le_mul_of_nonneg_right t.efficient (Nat.cast_nonneg (α:=ℝ) (volume R k))
  have q := mul_le_mul_of_nonneg_left c
    (mul_nonneg l.pos.le (Nat.cast_nonneg (α:=ℝ) (volume R k)))
  have y : 0 ≤ fee*R.h*ξ := mul_nonneg (mul_nonneg
    (zero_le_one.trans positive_fee) (hpos R).le) l.pos.le
  rw [←Nat.cast_pow,←volume]
  linarith only [u,q,y,l.expense]

theorem pay : Tower.frac R k (Fin j)+fee ≤ w := by
  have c : 3*(j:ℝ)*volume R k ≤ w := by
    have t₀ : (0:ℝ) < j := Nat.cast_pos.mpr t.jp
    have n : (0:ℝ) < volume R k := Nat.cast_pos.mpr (volume_pos R k)
    apply (log_le_log_iff (by positivity) l.positive).mp
    rw [log_mul (by positivity) n.ne',log_mul (by norm_num) t₀.ne']
    linarith only [l.last,l.budget,l.long,t.small,log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3)]
  apply le_trans _ c
  apply le_of_mul_le_mul_right _ l.semipos
  refine (l.fee_bound t).trans ?_
  have x : 1+2*ξ ≤ 3*(R.h*(1-3*ξ)) := by
    have z := mul_le_mul_of_nonneg_right R.scale (show 0 ≤ 1-3*ξ by linarith [l.tiny])
    linarith only [z,l.tiny]
  have e := mul_le_mul x (Nat.cast_le.mpr t.pooled : (h:ℝ) ≤ j)
    (Nat.cast_nonneg _) (mul_nonneg (by norm_num) l.semipos.le)
  exact (mul_le_mul_of_nonneg_right e (Nat.cast_nonneg _)).trans_eq (by ring)

theorem earns {I : Type} [Fintype I] (q : Fintype.card I=components r D) :
    (1-12*ξ)*(D/2*a)*(Tower.frac R k (Fin j)+fee) ≤
      income R k I (Fin (h*seats R D k)) (seats R D k) := by
  have v : (0:ℝ) < seats R D k := Nat.cast_pos.mpr l.seats_pos
  rw [income,Fintype.card_fin,Nat.cast_mul,mul_right_comm (h:ℝ), mul_div_cancel_right₀ _ v.ne']
  apply le_of_mul_le_mul_right _ l.semipos
  rw [mul_assoc ((1-12*ξ)*(D/2*a))]
  have u : 0 ≤ (1-12*ξ)*(D/2*a) := mul_nonneg (by linarith [l.tiny])
    (mul_nonneg (by positivity) l.apos.le)
  refine (mul_le_mul_of_nonneg_left (l.fee_bound t) u).trans ?_
  have g := mul_le_mul_of_nonneg_right l.target_rate
    (mul_nonneg (Nat.cast_nonneg (α:=ℝ) h) (Nat.cast_nonneg (α:=ℝ) (volume R k)))
  rw [Tower.price,q,←Nat.cast_pow,←volume]
  linarith only [g]
end Run


end
end EpsNets3D.Transversals.Window16
