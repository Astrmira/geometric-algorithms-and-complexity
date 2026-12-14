module

public import EpsNetsAnalysis.Transversals.Rows.Price

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def fee (k : ℕ) (w s : ℝ) :=
  (if s ≤ w then 1 else 0) + (if w < s ∧ s ≤ 2^k*w then 4*w/s else 0)

theorem count (n : ℕ) (z : 0 < a) (q : 0 ≤ b) :
    a*(∑ r ∈ Icc 1 n, if a*r ≤ b then (1:ℝ) else 0) ≤ b := by
  let H := (Icc 1 n).filter fun r : ℕ => a*r ≤ b
  have p : H ⊆ Icc 1 ⌊b/a⌋₊ := by
    intro r m
    obtain ⟨e,v⟩ := mem_filter.mp m
    exact mem_Icc.mpr ⟨(mem_Icc.mp e).1,Nat.le_floor ((le_div_iff₀ z).mpr
      (by rw [mul_comm];exact v))⟩
  have t : H.card ≤ ⌊b/a⌋₊ := by simpa using card_le_card p
  rw [←sum_filter,sum_const,nsmul_eq_mul,mul_one,mul_comm]
  exact (le_div_iff₀ z).mp ((Nat.cast_le.mpr t).trans (Nat.floor_le (by positivity)))

theorem fee_step (k : ℕ) (q : 0 ≤ b) (z : 0 < s) :
    fee (k+1) b s ≤ fee k b s + (4/2^k) * (if s ≤ 2^(k+1)*b then 1 else 0) := by
  unfold fee
  rw [add_assoc]
  apply add_le_add_right
  by_cases t : b<s ∧ s≤2^(k+1)*b
  · rw [ite_eq_left t,ite_eq_left t.2,mul_one]
    by_cases m : s ≤ 2^k*b
    · rw [ite_eq_left (And.intro t.1 m)]
      exact le_add_of_nonneg_right (by positivity)
    rw [ite_eq_right (by tauto : ¬ (b<s ∧ s≤2^k*b)),zero_add,div_le_div_iff₀ z (by positivity)]
    linarith
  rw [ite_eq_right t]
  exact add_nonneg (ite_nonneg (by positivity) le_rfl)
    (mul_nonneg (by positivity) (ite_nonneg zero_le_one le_rfl))

theorem fee_bill (k n : ℕ) (z : 0 < a) (q : 0 ≤ b) :
    a*(∑ r ∈ Icc 1 n,fee k b (a*r)) ≤ (1+8*(k:ℝ))*b := by
  induction k with
  | zero =>
    have h (r : ℕ) : fee 0 b (a*r) = if a*r ≤ b then 1 else 0 := by
      simp [fee,show ¬(b < a*r ∧ a*r ≤ b) from fun h => h.1.not_ge h.2]
    simp only [h,Nat.cast_zero,mul_zero,add_zero,one_mul]
    exact count n z q
  | succ k ih =>
    have e := count n z (show 0 ≤ 2^(k+1)*b by positivity)
    have f := mul_le_mul_of_nonneg_left e (show 0 ≤ (4:ℝ)/2^k by positivity)
    have t (r : ℕ) (v : r ∈ Icc 1 n) := fee_step k q
      (show 0 < a*r by have p : 0 < r := (mem_Icc.mp v).1; positivity)
    apply (mul_le_mul_of_nonneg_left (sum_le_sum t) z.le).trans
    rw [sum_add_distrib,←mul_sum,mul_add,mul_left_comm a (4/2^k)]
    apply (add_le_add ih f).trans_eq
    rw [pow_succ,Nat.cast_succ]
    field_simp
    ring


end
end EpsNets3D.Transversals.Rows
