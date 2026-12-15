module

public import EpsNetsAnalysis.Transversals.TimeGrid.Increment

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


/-- 每次细分为任意多段，一次估计全部子段，省去逐层比较的累积损失。 -/
theorem variance {z : ℕ → ℝ} (m : u ≤ M)
    (g : (∑ i ∈ range n,(B:ℝ)*z i) ≤ ((n*B:ℕ):ℝ)*u) :
    ((n*B:ℕ):ℝ)*(M-u)^2 + ∑ i ∈ range n,(B:ℝ)*(z i-u)^2 ≤
      ∑ i ∈ range n,(B:ℝ)*(M-z i)^2 := by
  have c : ((n*B:ℕ):ℝ)*(M-u)^2 = ∑ _ ∈ range n,(B:ℝ)*(M-u)^2 := by
    rw [sum_const,card_range,nsmul_eq_mul]
    push_cast
    ring
  have q := mul_le_mul_of_nonneg_left g (show (0:ℝ) ≤ 2*(M-u) by linarith)
  have t : ((n*B:ℕ):ℝ)*u = ∑ _ ∈ range n,(B:ℝ)*u := by
    rw [sum_const,card_range,nsmul_eq_mul]
    push_cast
    ring
  rw [t] at q
  have y := sub_nonneg.mpr q
  simp only [mul_sum,←sum_sub_distrib] at y
  rw [c]
  apply (le_add_of_nonneg_right y).trans_eq
  simp only [←sum_add_distrib]
  exact sum_congr rfl fun _ _ => by ring

def Good (Q : ℕ → ℕ → ℝ) (a n B : ℕ) (δ : ℝ) :=
  ∀ i ∈ range n,|line Q (start a B i) B-line Q a (n*B)| ≤ δ

theorem Increment.gain (h : Increment Q K M) (a : ℕ) (b : 0 < B) (p : 0 < n) (d : 0 ≤ δ) :
    energy M Q a (n*B)+(if Good Q a n B δ then 0 else (B:ℝ)*δ^2) ≤
      ∑ i ∈ range n,energy M Q (start a B i) B := by
  apply le_trans _ (variance (h.ceiling a (Nat.mul_pos p b)) (h.sum_lines a b p))
  apply add_le_add le_rfl
  split
  · exact sum_nonneg fun _ _ => by positivity
  rename_i e
  unfold Good at e
  push Not at e
  obtain ⟨i,j,t⟩ := e
  have y := pow_le_pow_left₀ d t.le 2
  rw [sq_abs] at y
  exact (mul_le_mul_of_nonneg_left y (Nat.cast_nonneg B)).trans
    (single_le_sum (f:=fun i => (B:ℝ)*(line Q (start a B i) B-line Q a (n*B))^2)
      (fun _ _ => by positivity) j)

end
end EpsNets3D.Transversals.TimeGrid
