module

public import EpsNetsAnalysis.Transversals.Roster.Data
public import Mathlib.Algebra.BigOperators.Fin
public import Mathlib.Tactic.Positivity

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open Finset FiniteBallTables

/-- 每列和各行的加权绝对误差。若总改变量不到原总绝对量的一半，
则不能把零加权和的向量改成各项非负且至少一项正的向量。 -/
theorem charge_obstruction {n : ℕ} (x y : Fin n → ℝ) (D : ℝ) (hD : 0 < D)
    (B : Fin n → Fin n → ℝ) (cancel : ∑ i, x i = 0)
    (nz : ∀ i, 0 ≤ y i) (yes : ∃ i, 0 < y i)
    (bound : ∀ i, D * |y i - x i| ≤ ∑ j, B i j)
    (columns : ∀ j, 1021 * (∑ i, B i j) ≤ 510 * (D * |x j|)) : False := by
  obtain ⟨j,h⟩ := yes
  have pos : 0 < ∑ i, y i :=
    sum_pos' (fun i _ => nz i) ⟨j,mem_univ _,h⟩
  have err := sum_le_sum (s:=univ) (fun i _ => bound i)
  rw [← mul_sum, sum_comm (f:=B)] at err
  have cap := sum_le_sum (s:=univ) (fun i _ => columns i)
  simp only [← mul_sum] at cap
  have low : (∑ i, y i) ≤ ∑ i, |y i-x i| := by
    have z := sum_le_sum (s:=univ) (fun i _ => le_abs_self (y i - x i))
    rwa [sum_sub_distrib,cancel,sub_zero] at z
  have high : (∑ i, |x i|) ≤ (∑ i, y i) + ∑ i, |y i-x i| := by
    rw [← sum_add_distrib]
    apply sum_le_sum
    intro i _
    simpa only [sub_sub_cancel,abs_of_nonneg (nz i)] using abs_sub (y i) (y i-x i)
  have e := mul_lt_mul_of_pos_left (lt_of_lt_of_le pos low) hD
  have f := mul_le_mul_of_nonneg_left (high.trans (add_le_add_left low _)) hD.le
  rw [mul_add] at f
  linarith only [e, f, err, cap]

/-- 坐标误差逐项估计。只用原始余量的线性组合恢复三个斜率差。 -/
theorem charge_row {n : ℕ} (a d : Fin 3 → ℝ) (x : Fin n → ℝ)
    (w D : ℝ) (hd : 0 < D) (C : Fin 3 → Fin n → ℝ)
    (recov : ∀ k, D * a k = ∑ j, C k j * x j)
    (small : ∀ k, |d k| ≤ 51) :
    D * |w * (∑ k, a k * d k)| ≤
      ∑ j, 51 * |w| * (∑ k, |C k j|) * |x j| := by
  rw [abs_mul, mul_left_comm, ← abs_of_pos hd, ← abs_mul D,
      mul_sum]
  calc
    _ ≤ |w| * ∑ k, ∑ j, 51 * |C k j| * |x j| := by
      refine mul_le_mul_of_nonneg_left ((abs_sum_le_sum_abs _ _).trans ?_) (abs_nonneg _)
      apply sum_le_sum
      intro k _
      rw [← mul_assoc, recov, abs_mul]
      calc
        _ ≤ (∑ j, |C k j*x j|)*51 :=
          mul_le_mul (abs_sum_le_sum_abs _ _) (small k) (abs_nonneg _)
            (sum_nonneg fun _ _ => abs_nonneg _)
        _ = _ := by
          rw [sum_mul]
          exact sum_congr rfl fun i _ => by rw [abs_mul]; ring
    _ = _ := by
      rw [sum_comm, mul_sum]
      exact sum_congr rfl fun j _ => by
        rw [mul_sum, mul_sum, sum_mul]
        exact sum_congr rfl fun k _ => by ring

end
end EpsNets3D.Transversals.Roster
