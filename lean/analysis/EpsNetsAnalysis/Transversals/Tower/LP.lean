module

public import EpsNetsAnalysis.Transversals.Tower.Core

@[expose] public section

namespace EpsNets3D.Transversals.Tower
noncomputable section
open scoped Classical
open Finset

open Real Packet Nav

variable {A B X L I J W V Z : Type} {k d n : ℕ} {s t p q ξ : ℝ} {r : Rates ξ}
  [Fintype X] [Fintype L] [Fintype I] [Fintype J] [Fintype W] [Fintype V]
  [DecidableEq I]

variable (T : Model r k X L) (f : W → I → J)


def frac (r : Rates ξ) (k : ℕ) (J : Type) [Fintype J] :=
  Fintype.card J * ((r.radix:ℝ)^k) / (r.h*(1-3*ξ))

def weight (I J W : Type) [Fintype I] (T : Model r k X L) :
    Site I J W T → ℝ
  | .inl _ => 1/floorCost r k I
  | .inr _ => 0

omit [DecidableEq I] in
theorem sum_weight (T : Model r k X L) [Nonempty I] (p : 0 < k) (x : ξ ≤ 1/6) :
    (∑ _ : Token I J L,(1:ℝ)/floorCost r k I) = frac r k J := by
  have a : 0 < r.h := zero_lt_one.trans_le r.scale
  have u : 0 < 1-3*ξ := by linarith
  have j : (0:ℝ) < Fintype.card I := Nat.cast_pos.mpr Fintype.card_pos
  rw [sum_const,card_univ,nsmul_eq_mul,floorCost,frac,
    Fintype.card_prod,Fintype.card_prod,T.labels,T.inputs]
  push_cast
  field_simp

theorem total [Nonempty I] (p : 0 < k) (x : ξ ≤ 1/6) :
    (∑ i,weight I J W T i) = frac r k J := by
  rw [Fintype.sum_sum_type]
  simp only [weight,sum_const_zero,add_zero]
  exact sum_weight (T:=T) p x

theorem load_eq (z : Site I J W T) :
    load (accepts T f) (weight I J W T) z =
    ∑ i : Token I J L,if accepts T f (.inl i) z then 1/floorCost r k I else 0 := by
  rw [load,sum_filter,Fintype.sum_sum_type]
  simp [weight]

theorem load_test (z : W × Test I T) :
    load (accepts T f) (weight I J W T) (.inr z) =
      size T z.2.val / floorCost r k I := by
  rw [load_eq]
  simp only [Token,Fintype.sum_prod_type,accepts,marked,size,sum_div]
  apply sum_congr rfl
  intro i _
  rw [sum_eq_single_of_mem (f z.1 i) (mem_univ _)]
  · simp [div_eq_mul_inv]
  intro j _ n
  simp [Ne.symm n]

theorem affordable [Nonempty I] (e : ξ ≤ 1/6) (p : 2 ≤ k) (l : 1 ≤ frac r k J) :
    Feasible (accepts T f) (weight I J W T) := by
  have a := floor_min (r:=r) (I:=I) e p
  have b := zero_lt_one.trans_le a
  constructor
  · rintro (t|z)
    · exact div_nonneg zero_le_one b.le
    exact le_rfl
  · rintro (t|z)
    · exact (div_le_iff₀ b).mpr (by rw [one_mul];exact a)
    exact zero_le_one
  rintro (t|z)
  · rw [load_eq]
    apply le_trans (l.trans_eq (sum_weight (I:=I) T (by omega) e).symm)
    apply sum_le_sum
    intro i _
    rw [ite_eq_left (show accepts T f (.inl i) (.inl t) from trivial)]
  rw [load_test,le_div_iff₀ b,one_mul]
  exact z.2.property

end
end EpsNets3D.Transversals.Tower
