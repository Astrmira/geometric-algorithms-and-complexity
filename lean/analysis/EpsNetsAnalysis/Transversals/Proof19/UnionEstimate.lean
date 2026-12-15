module

public import EpsNetsAnalysis.Transversals.Proof19.ExpansionScale

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

theorem rearrange (u : 0 < n) (v : 0 < j) (z : 0 < r) (p : r+j ≤ k*j) (m : ℕ) :
    (4*((m*n:ℕ):ℝ)/j)^j * (4*(n:ℝ)/r)^r * (((r:ℝ)/n)^k)^j =
      (4*(m:ℝ)*r/j)^j * (4:ℝ)^r * ((r:ℝ)/n)^(k*j-(r+j)) := by
  rw [←pow_mul, ←Nat.add_sub_of_le p, pow_add,pow_add]
  push_cast
  simp only [div_pow,mul_pow]
  field_simp
  simp only [Nat.add_sub_cancel_left];ring

theorem majorize (v : 0 < j) (h : r ≤ k*j) (m : ℕ) :
    (4*(m:ℝ)*r/j)^j * (4:ℝ)^r ≤ (factor k m:ℝ)^j := by
  unfold factor
  push_cast
  rw [mul_pow _ ((4:ℝ)^k),←pow_mul]
  apply mul_le_mul _ (pow_le_pow_right₀ (by norm_num) h) (by positivity) (by positivity)
  apply pow_le_pow_left₀ (by positivity)
  rw [div_le_iff₀ (by positivity : (0:ℝ)<j),mul_assoc (4*(m:ℝ))]
  exact mul_le_mul_of_nonneg_left (by exact_mod_cast h) (by positivity)

theorem volume (a : 3 ≤ k) (b : 0 < m) (u : 0 < n) (v : 0 < j)
    (h : k*j*allowance k m ^ 4 ≤ n) :
    ((m*n).choose j:ℝ) * n.choose (radius k j) * ((((radius k j:ℕ):ℝ)/n)^k)^j ≤ (1/4:ℝ)^j := by
  obtain ⟨g,c,p⟩ := sizes a j
  have r := v.trans_le g
  have l : radius k j + j ≤ k*j := by rw [mul_assoc] at p;omega
  refine (mul_le_mul_of_nonneg_right (mul_le_mul (choose_le _ v) (choose_le _ r)
    (by positivity) (by positivity)) (by positivity)).trans ?_
  rw [rearrange u v r l]
  exact (mul_le_mul_of_nonneg_right (majorize v c _) (by positivity)).trans
    (rate (by omega) b u c p h)

end
end EpsNets3D.Transversals.Hard.Sample
