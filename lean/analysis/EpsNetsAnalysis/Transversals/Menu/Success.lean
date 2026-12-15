module

public import EpsNetsAnalysis.Transversals.Menu.Threshold

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

theorem paid (P : RectDual.Sample N) (h : 0 < r₀) (e : r₀ ≤ N)
    (a : 0 < η)
    (g : ∀ r ∈ G, r₀ ≤ r ∧ r ≤ N ∧ cut N ≤ r ∧ width N r₀ ≤ 2*width N r)
    (z : ∀ r ∈ G, η*(score N r:ℝ) ≤ demand P r) :
    (η * Multi.mass G/128) * (N:ℝ)*width N r₀ ≤ ∑ r ∈ G, (demand P r:ℝ) := by
  have m : 0 < N := h.trans_le e
  rw [Multi.mass,mul_sum,div_eq_mul_inv,sum_mul,sum_mul,sum_mul]
  apply sum_le_sum
  intro i j
  obtain ⟨u,v,b,y⟩ := g i j
  have p := h.trans_le u
  have f := wide p v b
  apply le_trans _ (z _ j)
  have t := mul_le_mul_of_nonneg_left y (show (0:ℝ) ≤ N/i by positivity)
  calc
    _ = η*((N:ℝ)/i * width N r₀/128) := by ring
    _ ≤ _ := mul_le_mul_of_nonneg_left (by linarith only [t,f]) a.le

def allowance (k : ℕ) (η : ℝ) := 2048000*((k:ℝ)+1)^2 / η

theorem allowance_pos (k : ℕ) (a : 0 < η) : 0 < allowance k η := by
  unfold allowance
  positivity

theorem success (P : RectDual.Sample N) (h : 0 < r₀) (e : r₀ ≤ N)
    (a : 0 < η) (b : (2:ℝ)^k ≤ width N r₀) (c : 40960 ≤ η * 2^k)
    (g : ∀ r ∈ G, r₀ ≤ r ∧ r ≤ N ∧ cut N ≤ r ∧ width N r₀ ≤ 2*width N r)
    (z : ∀ r ∈ G, η*(score N r:ℝ) ≤ demand P r) :
    Multi.mass G ≤ allowance k η := by
  have m := h.trans_le e
  have t : 0 < width N r₀ := zero_lt_one.trans_le (width_ge h e)
  have l := (paid P h e a g z).trans (localized_cost P h e (fun r j => (g r j).1) b)
  have v := le_of_mul_le_mul_right
    (le_of_mul_le_mul_right l t) (by positivity : (0:ℝ) < N)
  have u : 160*Multi.mass G/(2:ℝ)^k ≤ η*Multi.mass G/256 := by
    rw [div_le_iff₀ (by positivity)]
    linarith only [mul_le_mul_of_nonneg_right c (mass_nonneg G)]
  unfold allowance
  rw [le_div_iff₀ a]
  linarith only [v,u]

theorem many (h : 0 < r₀) (e : r₀ ≤ N) (a : 0 < η)
    (b : (2:ℝ)^k ≤ width N r₀) (c : 40960 ≤ η * 2^k)
    (g : ∀ r ∈ G, r₀ ≤ r ∧ r ≤ N ∧ cut N ≤ r ∧ width N r₀ ≤ 2*width N r)
    {A : Finset (RectDual.Sample N)} (z : Succeeds demand η A G) :
    Multi.mass G ≤ A.card * allowance k η := by
  let B := fun P : Sample N => G.filter fun r => η*(score N r:ℝ) ≤ demand P r
  have q (P : Sample N) (_ : P ∈ A) : Multi.mass (B P) ≤ allowance k η :=
    success P h e a b c (fun i m => g i (mem_filter.mp m).1) (fun _ m => (mem_filter.mp m).2)
  calc
    _ ≤ ∑ r ∈ G, ∑ P ∈ A, if η*(score N r:ℝ) ≤ demand P r then 1/(r:ℝ) else 0 := by
      apply sum_le_sum
      intro r j
      obtain ⟨P,m,t⟩ := z r j
      have e₀ : η*(score N r:ℝ) ≤ demand P r := t
      apply le_trans _ (single_le_sum (s:=A) (f:=fun P =>
        if η*(score N r:ℝ) ≤ demand P r then 1/(r:ℝ) else 0)
        (fun _ _ => ite_nonneg (by positivity) (by norm_num)) m)
      rw [ite_eq_left e₀]
    _ = ∑ P ∈ A, Multi.mass (B P) := by simp only [B,Multi.mass,sum_filter]; rw [sum_comm]
    _ ≤ ∑ _P ∈ A, allowance k η := sum_le_sum q
    _ = _ := by rw [sum_const,nsmul_eq_mul]

end
end EpsNets3D.Transversals.Menu
