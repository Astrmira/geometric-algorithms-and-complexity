module

public import EpsNetsAnalysis.Transversals.Proof19.RandomRows

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

theorem down_upper (h : r ≤ n) (t : k ≤ n) :
    r.descFactorial k * n^k ≤ r^k * n.descFactorial k := by
  induction k with
  | zero => simp
  | succ k ih =>
    have l : (r-k)*n ≤ r*(n-k) := by
      by_cases a : k ≤ r
      · have g := Nat.mul_le_mul_left k h
        rw [Nat.sub_mul,Nat.mul_sub]
        rw [mul_comm r k]
        omega
      simp [Nat.sub_eq_zero_of_le (le_of_not_ge a)]
    rw [Nat.descFactorial_succ,Nat.descFactorial_succ,pow_succ,pow_succ]
    exact (show _ = ((r-k)*n)*(r.descFactorial k*n^k) by ring).trans_le
      ((Nat.mul_le_mul l (ih (by omega))).trans_eq (by ring))

theorem draw_upper (h : r ≤ n) (t : k ≤ n) (g : 0 < n) :
    (r.choose k : ℝ)/n.choose k ≤ ((r:ℝ)/n)^k := by
  have a : (0:ℝ) < n.choose k := by exact_mod_cast Nat.choose_pos t
  have b : (0:ℝ) < n := by exact_mod_cast g
  rw [div_pow,div_le_div_iff₀ a (pow_pos b _)]
  have v := down_upper h t
  rw [Nat.descFactorial_eq_factorial_mul_choose,Nat.descFactorial_eq_factorial_mul_choose,
    mul_assoc,mul_left_comm (r^k)] at v
  exact_mod_cast (le_of_mul_le_mul_left v (Nat.factorial_pos k))

theorem draw_lower (dpos : 0 < d) (k0 : k ≤ n)
    (h : n ≤ d*r) (t : 2*d*k ≤ n) :
    (1:ℝ)/(2*d)^k ≤ (r.choose k:ℝ)/n.choose k := by
  have a : (0:ℝ) < n.choose k := by exact_mod_cast Nat.choose_pos k0
  have b : (0:ℝ) < d := by exact_mod_cast dpos
  rw [div_le_div_iff₀ (by positivity) a,one_mul]
  have p : n ≤ (r+1-k)*(2*d) := by
    rw [Nat.sub_mul,Nat.add_mul,mul_comm k (2*d)]
    apply Nat.le_sub_of_add_le;nlinarith
  have u : n.descFactorial k ≤ r.descFactorial k*(2*d)^k := calc
    _ ≤ n^k := Nat.descFactorial_le_pow n k
    _ ≤ ((r+1-k)*(2*d))^k := Nat.pow_le_pow_left p _
    _ ≤ _ := by rw [mul_pow];exact Nat.mul_le_mul_right _ (Nat.pow_sub_le_descFactorial ..)
  rw [Nat.descFactorial_eq_factorial_mul_choose,Nat.descFactorial_eq_factorial_mul_choose,mul_assoc] at u
  exact_mod_cast (le_of_mul_le_mul_left u (Nat.factorial_pos k))

end
end EpsNets3D.Transversals.Hard.Sample
