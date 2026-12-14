module

public import EpsNetsAnalysis.Transversals.FiniteLaw.Factor

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

def coin : Law Bool := bern (1/2) (by constructor <;> norm_num)

def toss (A : Type) [Fintype A] [DecidableEq A] : Law (A → Bool) := product fun _ => coin

def size (S : A → Bool) := ∑ i, obs (S i)

def phi (x : ℝ) := x/4-x^2/2

def potential (d : A → ℝ) := ∑ i, phi (d i)

def score (x : ℝ) (b : Bool) := phi x + x*(1/4-obs b)

theorem score_small (a : 0 ≤ x) : coin.avg (fun b => exp (score x b)) ≤ 1 := by
  have q : exp (-x) ≤ 1-x+x^2 := by
    rw [exp_neg,inv_le_iff_one_le_mul₀ (exp_pos x)]
    have v : 0 ≤ 1-x+x^2 := by nlinarith [sq_nonneg (x-1/2)]
    have r := mul_le_mul_of_nonneg_left (add_one_le_exp x) v
    linarith only [r,pow_nonneg a 3]
  have c : 1/2 * exp (-x)+1/2 ≤ exp (-x/2+x^2/2) :=
    by linarith [add_one_le_exp (-x/2+x^2/2)]
  rw [coin,bern_avg]
  change 1/2 * exp (phi x + x*(1/4-1)) + (1-1/2)*exp (phi x+x*(1/4-0)) ≤ 1
  rw [show phi x+x*(1/4-1) = x/2-x^2/2 + -x from by unfold phi;ring,
    show phi x+x*(1/4-0) = x/2-x^2/2 from by unfold phi;ring,exp_add]
  have r := mul_le_mul_of_nonneg_left c (exp_pos (x/2-x^2/2)).le
  rw [←exp_add,show x/2-x^2/2 + (-x/2+x^2/2)=0 by ring,exp_zero] at r
  linarith

theorem exp_penalty (A : Type) [Fintype A] [DecidableEq A] :
    ∑ S : A → Bool, exp (-16*size S) ≤ exp (Fintype.card A/8192) := by
  have p : exp (-(16:ℝ)) ≤ 1/8192 := by
    rw [exp_neg,inv_eq_one_div]
    apply one_div_le_one_div_of_le (by norm_num)
    have h : (2:ℝ) ≤ exp 1 := by linarith [add_one_le_exp 1]
    have e := pow_le_pow_left₀ (by norm_num : (0:ℝ) ≤ 2) h 16
    rw [←exp_nat_mul] at e
    norm_num at e
    linarith
  have c : ∑ b : Bool, exp (-16*obs b) ≤ exp (1/8192) := by
    simp only [Fintype.sum_bool,obs,↓reduceIte,Bool.false_eq_true,mul_one,mul_zero,exp_zero]
    linarith [add_one_le_exp ((1:ℝ)/8192)]
  unfold size
  simp_rw [mul_sum,exp_sum]
  rw [←Fintype.prod_sum (fun _ : A => fun b : Bool => exp (-16*obs b)),
    prod_const,card_univ,div_eq_mul_one_div,exp_nat_mul]
  exact pow_le_pow_left₀ (sum_nonneg fun _ _ => (exp_pos _).le) c _

def mixture (d : (A → Bool) → A → ℝ) (P : A → Bool) :=
  ∑ S : A → Bool, exp (-16*size S - Fintype.card A/8192) *
    exp (∑ i,score (d S i) (P i))

theorem mix_le (d : (A → Bool) → A → ℝ) (a : ∀ S i,0 ≤ d S i) :
    (toss A).avg (mixture d) ≤ 1 := by
  unfold mixture
  rw [Law.avg_sum]
  have u : ∀ S : A → Bool, (toss A).avg (fun P => exp (∑ i,score (d S i) (P i))) ≤ 1 :=
    fun S => exp_prod coin (fun i => score (d S i)) (fun i => score_small (a S i))
  apply le_trans (b:=∑ S : A → Bool, exp (-16*size S - Fintype.card A/8192))
  · apply sum_le_sum
    intro S _
    rw [Law.avg_mul]
    exact mul_le_of_le_one_right (exp_pos _).le (u S)
  simp_rw [exp_sub]
  simp only [div_eq_mul_inv,←sum_mul]
  rw [←div_eq_mul_inv,div_le_one (exp_pos _)]
  simpa only [div_eq_mul_inv] using exp_penalty A

end
end EpsNets3D.Transversals.Lines
