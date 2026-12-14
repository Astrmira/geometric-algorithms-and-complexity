module

public import EpsNetsAnalysis.Transversals.Slice.Cut

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {f g : I → ℝ}

theorem small_height (h : 1 ≤ b) (w : Short b x) (v : Short b y)
    (e : |x-y| < 4*step b 0) : x=y := by
  apply short_unique h w v (z:=x)
  · simpa using thin_pos b
  linarith [thin_large h,thin_pos b]

omit [Fintype I] [DecidableEq I] in
theorem data (h : 1 ≤ b) (A : Curve) (q : ∀ i, ShortPair b (f i,g i)) :
    Regular b A f g := by
  refine ⟨Or.inr (fun i => (q i).1),fun i _ => ?_,fun i j _ _ e => ?_⟩
  · exact ⟨(short_abs (q i).1).trans (by linarith [base_pos b]),
      (short_abs (q i).2).trans (by linarith [base_pos b])⟩
  rw [show g i=g j from small_height h (q i).2 (q j).2 e,sub_self,abs_zero]
  positivity

/-- 对极短高度变化直接控制平方宽度，避免将实数站点替换为代数网格。 -/
theorem short_interval (h : 1 ≤ b) (e : |x-y| < 4*step b 0) :
    |x-y| * base b^16 ≤ thin b^2/2 := by
  have q := base_pos b
  apply (mul_le_mul_of_nonneg_right e.le (by positivity : 0 ≤ base b^16)).trans
  unfold step thin
  have j := pow_le_pow_left₀ (by norm_num : (0:ℝ) ≤ 2) (base_two h) 8
  field_simp
  norm_num at j ⊢
  linarith

theorem quadratic (h : 1 ≤ b) (l : |x| ≤ 2*base b) (r : |y| ≤ 2*base b)
    (q : |A.c₁| ≤ base b^6) (p : |A.c₂| ≤ base b^4) (t : |A.c₄| ≤ 1) :
    |A.rad x-A.rad y| ≤ |x-y| * base b^16 := by
  let B := base b
  have m : 2 ≤ B := base_two h
  have j : 0 < B := base_pos b
  have eq : A.rad x-A.rad y = (x-y)*(A.c₁+A.c₂*(x+y)+A.c₄*(x+y)*(x^2+y^2)) := by
    unfold Curve.rad;ring
  rw [eq,abs_mul]
  apply mul_le_mul_of_nonneg_left _ (abs_nonneg _)
  have a : |x+y| ≤ 4*B := (abs_add_le ..).trans (by unfold B;linarith)
  have u : |x^2+y^2| ≤ 8*B^2 := by
    rw [abs_of_nonneg (by positivity)]
    have c : x^2 ≤ (2*B)^2 := by simpa only [sq_abs] using pow_le_pow_left₀ (abs_nonneg _) l 2
    have d : y^2 ≤ (2*B)^2 := by simpa only [sq_abs] using pow_le_pow_left₀ (abs_nonneg _) r 2
    linarith
  have v : |A.c₁ + A.c₂*(x+y)| ≤ B^6+B^4*(4*B) := by
    apply (abs_add_le ..).trans
    rw [abs_mul]
    exact add_le_add q (mul_le_mul p a (abs_nonneg _) (by positivity))
  have c : |A.c₄*(x+y)*(x^2+y^2)| ≤ 1*(4*B)*(8*B^2) := by
    rw [abs_mul,abs_mul]
    exact mul_le_mul (mul_le_mul t a (abs_nonneg _) (by norm_num)) u (abs_nonneg _) (by positivity)
  apply ((abs_add_le ..).trans (add_le_add v c)).trans
  change _ ≤ B^16
  have l1 : 1 ≤ B := by linarith
  have e := pow_le_pow_right₀ l1 (show 5 ≤ 6 by decide)
  have i := pow_le_pow_right₀ l1 (show 3 ≤ 6 by decide)
  have z := pow_le_pow_left₀ (by norm_num : (0:ℝ) ≤ 2) m 10
  linarith only [e,i,show 0 ≤ B^6 by positivity,mul_le_mul_of_nonneg_right z (show 0 ≤ B^6 by positivity)]


end
end EpsNets3D.Transversals.Slice
