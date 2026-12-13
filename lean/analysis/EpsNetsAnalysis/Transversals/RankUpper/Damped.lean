module

public import EpsNetsAnalysis.Transversals.RankUpper.Degree

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset


open Polynomial
variable {P Q : Polynomial ℝ} {x y z u M : ℝ}
  {a d j k l h n m t w D K : ℕ}

/-- 在补集大小逐层变化时，校正因子与两个广义二项式系数的联合界。 -/
def Damped (n k : ℕ) (P : Polynomial ℝ) :=
  ∀ j : ℕ, j < k → ∀ z : ℝ, ((k-j:ℕ):ℝ) ≤ z → j+z ≤ n →
    (k:ℝ)^2 * ((choosePoly (k-j)).eval z)^2 * (choosePoly j).eval (j+z) *
      (P.eval z)^2 ≤ 1

theorem boost_bound (e : Damped n k P) (g : j < k) (l : (k:ℝ) ≤ x) (v : x ≤ n) :
    (boost j (correct P k j)).eval x ≤ (x-k)/k := by
  let z := x-j
  let h := k-j
  have kh : 0 < k := by omega
  have u : (h:ℝ) ≤ z := by unfold h z;rw [Nat.cast_sub g.le];linarith
  have o : 1 ≤ (h:ℝ) := by exact_mod_cast show 1 ≤ h by omega
  have p : 0 < z := by linarith
  have t : (j:ℝ)+z=x := by unfold z;ring
  have w : z-h=x-k := by unfold h z;rw [Nat.cast_sub g.le];ring
  have s := e j g z u (by rwa [t])
  rw [t] at s
  have a := choose_pos (Nat.cast_le.mpr g.le |>.trans l)
  rw [boost_eval]
  have b : (z-1)*(z-h) ≤ z^2 := by
    apply (mul_le_mul (show z-1 ≤ z by linarith) (show z-h ≤ z by linarith)
      (by linarith) p.le).trans_eq (sq z).symm
  have r := mul_le_mul_of_nonneg_left b (sq_nonneg ((choosePoly h).eval z))
  have r' : (z-1)*((choosePoly h).eval (z-1))^2 ≤
      (x-k)*((choosePoly h).eval z)^2 := by
    apply le_of_mul_le_mul_left _ (sq_pos_of_pos p)
    rw [mul_left_comm,←mul_pow,choose_shift,←w]
    convert mul_le_mul_of_nonneg_left r (show 0 ≤ z-h by linarith) using 1 <;> ring
  apply (le_div_iff₀ (by positivity : (0:ℝ) < k)).mpr
  calc
    _ = (k:ℝ)*h*(choosePoly j).eval x*(P.eval z)^2*
        ((z-1)*((choosePoly h).eval (z-1))^2) := by unfold z h;ring
    _ ≤ (k:ℝ)*k*(choosePoly j).eval x*(P.eval z)^2*
        ((x-k)*((choosePoly h).eval z)^2) := by
      have i : (h:ℝ) ≤ k := by exact_mod_cast Nat.sub_le k j
      have m : 0 ≤ z-1 := by linarith
      gcongr
    _ = (x-k)*((k:ℝ)^2 * ((choosePoly (k-j)).eval z)^2 * (choosePoly j).eval x *
        (P.eval z)^2) := by unfold h;ring
    _ ≤ _ := mul_le_of_le_one_right (sub_nonneg.mpr l) s

theorem Damped.nonneg (e : Damped n k P) (g : 0 < k) :
    Nonneg (k:ℝ) (n:ℝ) (residual P k) := by
  intro x u
  rw [residual,eval_sub,eval_sub,eval_X,eval_C,eval_finsetSum,sub_nonneg]
  exact (sum_le_sum fun j v => boost_bound e (mem_range.mp v) u.1 u.2).trans_eq
    (by rw [sum_const,card_range,nsmul_eq_mul,mul_div_cancel₀ _ (by positivity)])

end
end EpsNets3D.Transversals.Rank
