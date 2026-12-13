module

public import EpsNetsAnalysis.Transversals.Omit.Root

@[expose] public section

namespace EpsNets3D.Transversals.Omit
noncomputable section
open scoped Classical
open Finset


open Grid Shallow Real
variable {α ρ : Type} {R : ρ → α → Prop} {N k m r : ℕ}

theorem size4 (N r : ℕ) :
    shallowSize 4 N r = 65536 * (N:ℝ)^2 * (↑(max 4 r):ℝ)^2 := by
  norm_num [shallowSize]
  <;> ring

theorem coefficient (q : 0 < k) :
    131072 * (↑(max 4 (k+1)):ℝ)^2 ≤ (2097152:ℝ)^k := by
  have l : max 4 (k+1) ≤ 2 * 2^k := by
    have w := Nat.lt_two_pow_self (n:=k)
    omega
  have h : (↑(max 4 (k+1)):ℝ) ≤ 2*2^k := by exact_mod_cast l
  calc
    _ ≤ 131072*(2*(2:ℝ)^k)^2 := by gcongr
    _ = 524288*((2:ℝ)^2)^k := by rw [←pow_mul, Nat.mul_comm 2 k, pow_mul];ring
    _ ≤ (524288:ℝ)^k*((2:ℝ)^2)^k := by
      exact mul_le_mul_of_nonneg_right (le_self_pow₀ (by norm_num) q.ne') (by positivity)
    _ = _ := by rw [←mul_pow];norm_num

def thin (N k : ℕ) := 1 / (2097152*root N k)

theorem thin_le (n : 0 < N) (k : ℕ) : 0 < thin N k ∧ thin N k ≤ 1 := by
  have p := root_ge n k
  unfold thin
  exact ⟨by have := root_pos n k; positivity,one_div_le_one_div_of_le (by norm_num : (0:ℝ) < 1)
    (by linarith) |>.trans_eq (by norm_num)⟩

theorem thin_cost (n : 0 < N) (q : 0 < k) :
    shallowSize 4 N (k+1) * thin N k ^ k ≤ N/2 := by
  have l := root_pos n k
  rw [thin,div_pow,one_pow,mul_pow,root_pow N q,mul_one_div,size4]
  rw [div_le_iff₀ (by positivity)]
  linarith only [mul_le_mul_of_nonneg_right (coefficient q) (sq_nonneg (N:ℝ))]

theorem uniform [Infinite α] (h : Lifted R 4) (n : 4 < N) (q : 0 < k) (u : k+1 ≤ N) :
    order N k / 4194304 ≤ (N:ℝ) - H R N (k+1) := by
  have p : 0 < N := by omega
  obtain ⟨l,w⟩ := thin_le p k
  have v : (H R N (k+1):ℝ) ≤ N*(1-thin N k) + shallowSize 4 N (k+1)*thin N k^(k+1) := by
    apply H_le p (by omega)
    intro P a
    subst N
    exact h.finite (by decide) n (by omega) u l.le w
  rw [pow_succ,←mul_assoc] at v
  have e : (N:ℝ)*thin N k = order N k/2097152 := by
    rw [order_eq p,thin]
    ring
  linarith only [v,e,mul_le_mul_of_nonneg_right (thin_cost p q) l.le]

end
end EpsNets3D.Transversals.Omit
