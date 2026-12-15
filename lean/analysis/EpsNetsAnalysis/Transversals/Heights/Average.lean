module

public import EpsNetsAnalysis.Transversals.Heights.Relations

@[expose] public section

namespace EpsNets3D.Transversals.Heights
noncomputable section
open scoped Classical
open Finset

abbrev Grid := Fin 4 × Fin 4
abbrev Role := Fin 12

abbrev kept (i j : Grid) := i.1 ≠ j.1 ∧ i.2 ≠ j.2

theorem nine : ∀ j : Grid, (univ.filter fun i => decide (kept i j)).card = 9 := by
  unfold kept
  decide +kernel

theorem weights (v : Grid → ℝ) :
    (∑ i : Grid, ∑ j : Grid, if kept i j then v j else 0) = 9 * ∑ j : Grid, v j := by
  rw [sum_comm,mul_sum]
  apply sum_congr rfl
  intro j _
  have n : (univ.filter fun i => kept i j).card = 9 := by
    simpa using nine j
  rw [← sum_filter,sum_const,n,nsmul_eq_mul]
  norm_num

-- 每种留出行列的方式都必须支付至少一单位，求和时每格恰好出现九次。
theorem price (b : Grid → Role → ℝ)
    (h : ∀ i, 1 ≤ ∑ j, if kept i j then ∑ r, b j r else 0) :
    (1:ℝ)/108 ≤ (∑ j, ∑ r, b j r)/((Fintype.card Grid:ℝ)*Fintype.card Role) := by
  have g := sum_le_sum (s:=univ) (fun i _ => h i)
  rw [weights (fun j => ∑ r, b j r)] at g
  norm_num [Grid, Role] at g ⊢
  linarith

theorem skew_bound {x y δ : ℝ} (h : (1:ℝ)/108 - δ ≤ x)
    (j : x ≤ y+6/2000+δ) (k : δ ≤ 1/2000) : 1/200 < y := by
  linarith

theorem interval {l r a b c d : ℝ} (u : l ≤ a) (v : b ≤ r)
    (e : a ≤ d) (f : c ≤ b) (s : ¬ (c ≤ l ∧ l ≤ d))
    (t : ¬ (c ≤ r ∧ r ≤ d)) : l ≤ c ∧ d ≤ r := by
  exact ⟨le_of_not_ge (fun g => s ⟨g,u.trans e⟩),
    le_of_not_ge (fun g => t ⟨f.trans v,g⟩)⟩

end
end EpsNets3D.Transversals.Heights
