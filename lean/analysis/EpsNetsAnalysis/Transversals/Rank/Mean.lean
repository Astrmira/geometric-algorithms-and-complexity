module

public import EpsNetsAnalysis.Transversals.Rank.Evals

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

def mean (A : Finset I) (f : I → ℝ) := (∑ i ∈ A,f i)/A.card

variable {A : Finset I} {x y : I → ℝ}

theorem mean_nonneg (h : ∀ i ∈ A,0 ≤ x i) : 0 ≤ mean A x :=
  div_nonneg (sum_nonneg h) (by positivity)

theorem mean_le (h : ∀ i ∈ A,x i ≤ y i) : mean A x ≤ mean A y :=
  div_le_div_of_nonneg_right (sum_le_sum h) (by positivity)

theorem mean_add (A : Finset I) (x y : I → ℝ) :
    mean A (fun i => x i+y i) = mean A x+mean A y := by
  simp [mean,sum_add_distrib,add_div]

theorem mean_mul (A : Finset I) (x : I → ℝ) (c : ℝ) :
    mean A (fun i => c*x i) = c*mean A x := by
  simp [mean,←mul_sum,mul_div_assoc]

theorem mean_eq (h : A.Nonempty) (e : ∀ i ∈ A,x i=a) : mean A x = a := by
  have p : (A.card:ℝ) ≠ 0 := by exact_mod_cast (card_pos.mpr h).ne'
  rw [mean,sum_congr rfl e,sum_const,nsmul_eq_mul,mul_div_cancel_left₀ _ p]

theorem mean_sq (A : Finset I) (x : I → ℝ) :
    (mean A x)^2 ≤ mean A (fun i => (x i)^2) := by
  rcases A.eq_empty_or_nonempty with rfl|h
  · simp [mean]
  have e := mean_nonneg (A:=A) (x:=fun i => (x i-mean A x)^2)
    fun _ _ => sq_nonneg _
  simp only [show (fun i => (x i-mean A x)^2) =
    (fun i => (x i)^2+(-2*mean A x*x i)+(mean A x)^2) from by ext;ring,
    mean_add,mean_mul] at e
  have t : mean A (fun _ => (mean A x)^2) = (mean A x)^2 := mean_eq h fun _ _ => rfl
  linarith

theorem weighted_sq (A : Finset I) (x : I → ℝ) {w : I → ℝ} (h : ∀ i ∈ A,0 ≤ w i) :
    (∑ i ∈ A,w i*x i)^2 ≤ (∑ i ∈ A,w i) * ∑ i ∈ A,w i*(x i)^2 := by
  have l : (0:ℝ) ≤ ∑ i ∈ A,∑ j ∈ A,w i*w j*(x i-x j)^2 :=
    sum_nonneg fun i u => sum_nonneg fun j v => mul_nonneg (mul_nonneg (h _ u) (h _ v)) (sq_nonneg _)
  simp only [sq, sum_mul,mul_sum] at l ⊢
  have a : (∑ i ∈ A,∑ j ∈ A,w i*w j*(x i*x i)) =
      ∑ i ∈ A,∑ j ∈ A,w i*w j*(x j*x j) := by
    rw [sum_comm]
    exact sum_congr rfl fun i _ => sum_congr rfl fun j _ => by ring
  simp_rw [show ∀ i j,w i*w j*((x i-x j)*(x i-x j)) =
    w i*w j*(x i*x i)+w i*w j*(x j*x j)-2*((w i*x i)*(w j*x j)) by intros;ring,
    sum_sub_distrib,sum_add_distrib,←mul_sum] at l
  simp_rw [show ∀ i j, w i*w j*(x j*x j)=w i*(w j*(x j*x j)) by intros;ring] at a l
  conv_lhs => rw [sum_comm]
  conv_rhs => rw [sum_comm]
  simp only [show ∀ i,w i*x i*(∑ j ∈ A,w j*x j) = ∑ j ∈ A,w i*x i*(w j*x j) from fun _ => mul_sum ..] at l
  linarith

end
end EpsNets3D.Transversals.Rank
