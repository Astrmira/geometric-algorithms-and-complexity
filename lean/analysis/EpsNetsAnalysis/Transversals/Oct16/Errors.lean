module

public import EpsNetsAnalysis.Transversals.Oct16.Direction

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

def tiny (R : ℝ) := 1/R^10
def close (R x y : ℝ) := |x-y| ≤ 1/R^4

theorem tiny_pos (p : 8 ≤ R) : 0 < tiny R := by unfold tiny;positivity

theorem small_step (p : 8 ≤ R) : 1/R^4 ≤ 1 := by
  exact one_div_le_one_div_of_le (by norm_num) (one_le_pow₀ (by linarith)) |>.trans (by norm_num)

theorem once (p : 8 ≤ R) (a : budget R i x) (h : i ≤ 6) :
    |tiny R*x| ≤ 1/R^4 := by
  have m : 1 ≤ R := by linarith
  rw [abs_mul,abs_of_pos (tiny_pos p)]
  apply (mul_le_mul_of_nonneg_left (a.mono m h) (tiny_pos p).le).trans_eq
  unfold tiny
  field_simp

theorem twice (p : 8 ≤ R) (a : budget R i x) (h : i ≤ 16) :
    |(tiny R)^2*x| ≤ 1/R^4 := by
  have m : 1 ≤ R := by linarith
  rw [abs_mul,abs_of_nonneg (sq_nonneg _)]
  apply (mul_le_mul_of_nonneg_left (a.mono m h) (sq_nonneg _)).trans_eq
  unfold tiny
  field_simp

theorem near_two (p : 8 ≤ R) (a : close R x y) (l : |y| ≤ 1) : |x| ≤ 2 :=
  calc |x| ≤ |x-y|+|y| := by simpa using abs_add_le (x-y) y
       _ ≤ 2 := by linarith [le_trans a (small_step p)]

theorem close_product (p : 8 ≤ R) (a : close R x y) (l : |y| ≤ 1)
    (b : close R u v) (f : |v| ≤ 1) :
    |x*u-y*v| ≤ 3*(1/R^4) := by
  have m := mul_le_mul a f (abs_nonneg _) (by positivity)
  have n := mul_le_mul (near_two p a l) b (abs_nonneg _) (by norm_num)
  rw [show x*u-y*v=(x-y)*v+x*(u-v) by ring]
  exact (abs_add_le ..).trans (by rw [abs_mul,abs_mul];linarith only [m,n])

theorem close_dot [Fintype A] {a b c d : A → ℝ} (p : 8 ≤ R)
    (h : (Fintype.card A:ℝ) ≤ R) (f : ∀ i,close R (a i) (b i)) (g : ∀ i,|b i| ≤ 1)
    (j : ∀ i,close R (c i) (d i)) (l : ∀ i,|d i| ≤ 1) :
    |dot a c - dot b d| ≤ 1/16 := by
  rw [dot,dot,←sum_sub_distrib]
  have m := (abs_sum_le_sum_abs ..).trans (sum_le_sum (s:=univ) (fun i _ =>
    close_product p (f i) (g i) (j i) (l i)))
  rw [sum_const,card_univ,nsmul_eq_mul] at m
  apply m.trans
  apply (mul_le_mul_of_nonneg_right h (by positivity : 0 ≤ 3*(1/R^4))).trans
  field_simp
  nlinarith [pow_le_pow_left₀ (by norm_num) p 3]

theorem close_bent (p : 8 ≤ R) (a : |x| ≤ R) (e : Dir) (j : Fin 2) :
    close R (bent e (tiny R*x) j) (unit e j) := by
  have m : 2 ≤ R := by linarith
  have u : budget R 0 (unit e j) := by simpa [budget] using (norm_dir e j).1
  have v : budget R 0 (rot e j) := by simpa [budget] using (norm_dir e j).2
  have h := ((((one_budget a).pow 2).div (by norm_num : (1:ℝ)≤2)).mul u).neg
  have q := h.add (((power_budget (by linarith : 0 ≤ R) 10).mul (one_budget a)).mul v) m
  have z : (tiny R)^2 * (-(x^2/2*unit e j)+R^10*x*rot e j) =
      bent e (tiny R*x) j-unit e j := by
    simp only [bent,Pi.add_apply,Pi.smul_apply,smul_eq_mul,tiny]
    field_simp
    ring
  unfold close
  rw [←z]
  exact twice p q (by decide)

end
end EpsNets3D.Transversals.Oct16
