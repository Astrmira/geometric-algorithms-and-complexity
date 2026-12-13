module

public import EpsNetsAnalysis.Transversals.RankUpper.Boost

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

open Polynomial
variable {P Q : Polynomial ℝ} {x y : ℝ}

theorem choose_shift (x : ℝ) (d : ℕ) :
    x * (choosePoly d).eval (x-1) = (x-d)*(choosePoly d).eval x := by
  have a := congrArg (eval x) ((descPochhammer_succ_left ℝ d).symm.trans (descPochhammer_succ_right ..))
  simp only [eval_mul,eval_comp,eval_sub,eval_X,eval_one,eval_natCast] at a
  simp only [choosePoly,eval_mul,eval_C]
  linear_combination ((d.factorial:ℝ)⁻¹)*a

theorem choose_minus (d : ℕ) : ((choosePoly d).eval (-1))^2=1 := by
  induction d with
  | zero => simp [choosePoly]
  | succ d ih =>
    have e : (choosePoly (d+1)).eval (-1) = -(choosePoly d).eval (-1) := by
      simp only [choosePoly,eval_mul,eval_C,descPochhammer_succ_right,eval_sub,eval_X,
        eval_natCast,Nat.factorial_succ,Nat.cast_mul,Nat.cast_add,Nat.cast_one]
      field_simp;ring
    rw [e,neg_sq,ih]

theorem choose_zero (z : m < d) : (choosePoly d).eval (m:ℝ)=0 := by
  simp [choose_eval,ways,Nat.choose_eq_zero_of_lt z]

def correct (P : Polynomial ℝ) (k j : ℕ) :=
  C (Real.sqrt ((k-j:ℕ):ℝ)) * P.comp (Polynomial.X-C (j:ℝ)) *
    (choosePoly (k-j)).comp (Polynomial.X-C ((j:ℝ)+1))

def residual (P : Polynomial ℝ) (k : ℕ) := Polynomial.X-C (k:ℝ) -
  ∑ j ∈ range k,boost j (correct P k j)

theorem correct_eval (P : Polynomial ℝ) (k j : ℕ) (x : ℝ) :
    ((correct P k j).eval x)^2 = ((k-j:ℕ):ℝ)*(P.eval (x-j))^2*
      ((choosePoly (k-j)).eval (x-j-1))^2 := by
  simp only [correct,eval_mul,eval_C,eval_comp,eval_sub,eval_X,mul_pow,
    Real.sq_sqrt (show (0:ℝ) ≤ ((k-j:ℕ):ℝ) by positivity),sub_add_eq_sub_sub]

theorem boost_eval (j : ℕ) (P : Polynomial ℝ) (x : ℝ) :
    (boost j (correct P k j)).eval x = (choosePoly j).eval x*(x-j-1)*
      (((k-j:ℕ):ℝ)*(P.eval (x-j))^2*((choosePoly (k-j)).eval (x-j-1))^2) := by
  rw [boost,eval_mul,eval_mul,eval_pow,correct_eval,deficit,eval_sub,eval_X,eval_C,
    sub_add_eq_sub_sub]

theorem cross_zero (P : Polynomial ℝ) (h : m < k) (g : d ≠ m) :
    (boost d (correct P k d)).eval (m:ℝ)=0 := by
  rw [boost_eval]
  rcases g.lt_or_gt with l|l
  · have u : (m:ℝ)-d-1=((m-d-1:ℕ):ℝ) := by
      rw [Nat.cast_sub (by omega),Nat.cast_sub l.le,Nat.cast_one]
    rw [u,choose_zero (show m-d-1 < k-d by omega)]
    ring
  rw [choose_zero l]
  ring

theorem residual_zero (h : m < k) (v : P.eval 0=1) : (residual P k).eval (m:ℝ)=0 := by
  rw [residual,eval_sub,eval_sub,eval_X,eval_C,eval_finsetSum,
    sum_eq_single_of_mem m (mem_range.mpr h) (fun i _ e => cross_zero _ h e),
    boost_eval,choose_eval,ways,Nat.choose_self,Nat.cast_one,sub_self,zero_sub,choose_minus,
    v,Nat.cast_sub h.le]
  ring

end
end EpsNets3D.Transversals.Rank
