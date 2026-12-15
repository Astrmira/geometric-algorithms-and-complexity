module

public import EpsNetsAnalysis.Transversals.Proof19.CoverFailure

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

def radius (k j : ℕ) := (4*k*j-5*j)/4

def factor (k m : ℕ) := 4*m*k*4^k

def allowance (k m : ℕ) := 4*factor k m

theorem sizes (a : 3 ≤ k) (j : ℕ) :
    j ≤ radius k j ∧ radius k j ≤ k*j ∧ 4*radius k j + 5*j ≤ 4*k*j := by
  have q := Nat.mul_le_mul_right j a
  unfold radius
  rw [mul_assoc]
  omega

theorem radius_of_lt (h : 4*s + 5*j < 4*k*j) : s ≤ radius k j := by
  unfold radius;omega

theorem residual {x : ℝ} (p : 0 ≤ x) (a : 0 < s) (v : x*(4*(s:ℝ))^4 ≤ 1)
    (t : j ≤ 4*r) : (s:ℝ)^j*x^r ≤ (1/4:ℝ)^j := by
  have z : (0:ℝ) < s := by exact_mod_cast a
  let b := 1/(4*(s:ℝ))
  have u : x ≤ b^4 := by
    unfold b;rw [div_pow,one_pow];exact (le_div_iff₀ (by positivity)).mpr v
  have l : 0 ≤ b := by unfold b;positivity
  have h : b ≤ 1 := by
    apply (div_le_iff₀ (by positivity : (0:ℝ) < 4*s)).mpr
    have : (1:ℝ) ≤ s := by exact_mod_cast a
    linarith
  calc
    _ ≤ (s:ℝ)^j*(b^4)^r :=
      mul_le_mul_of_nonneg_left (pow_le_pow_left₀ p u r) (by positivity)
    _ ≤ (s:ℝ)^j*b^j := by
      rw [←pow_mul];exact mul_le_mul_of_nonneg_left (pow_le_pow_of_le_one l h t) (by positivity)
    _ = _ := by rw [←mul_pow];congr 1;unfold b;field_simp

theorem rate (k0 : 0 < k) (m0 : 0 < m) (n0 : 0 < n) (u : r ≤ k*j)
    (v : 4*r+5*j ≤ 4*k*j) (h : k*j*allowance k m ^ 4 ≤ n) :
    (factor k m:ℝ)^j * ((r:ℝ)/n)^(k*j-(r+j)) ≤ (1/4:ℝ)^j := by
  apply residual (by positivity) (by unfold factor;positivity) _ (by rw [mul_assoc] at v;omega)
  have l := (Nat.mul_le_mul_right (allowance k m ^ 4) u).trans h
  rw [div_mul_eq_mul_div,div_le_iff₀ (by positivity : 0 < (n:ℝ)),one_mul]
  unfold allowance at l;exact_mod_cast l

end
end EpsNets3D.Transversals.Hard.Sample
