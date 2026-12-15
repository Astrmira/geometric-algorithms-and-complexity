module

public import EpsNetsAnalysis.Transversals.Exchange.Tail

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable {A B Ω : Type} [Fintype Ω]

theorem or_union (P : Law Ω) (f g : Ω → Prop) :
    P.pr (fun i => f i ∨ g i) ≤ P.pr f + P.pr g := by
  unfold Law.pr
  rw [←Law.avg_add]
  apply Law.avg_le
  intro i
  by_cases a : f i <;> by_cases b : g i <;> simp [a,b]

theorem pr_many (P : Law Ω) {X : Ω → Prop} (I : Finset B) (G : B → Ω → Prop)
    (q : ∀ i ∈ I,P.pr (G i) ≤ v)
    (w : ∀ x,X x → ∃ i ∈ I,G i x) : P.pr X ≤ I.card * v := by
  apply (P.pr_mono w).trans
  refine (pr_union P I G).trans ?_
  simpa only [sum_const,nsmul_eq_mul] using sum_le_sum (s:=I) q

variable [Fintype A] [DecidableEq A]

theorem bern_prob (h : 0 ≤ p ∧ p ≤ 1) :
    (bern p h).pr (fun i => i = false) = 1-p := by
  rw [Law.pr,bern_avg]
  simp

theorem avoid_lower (h : 0 ≤ p) (v : p ≤ 1/2) : exp (-2*p) ≤ 1-p := by
  rw [neg_mul,exp_neg,inv_le_iff_one_le_mul₀ (exp_pos _)]
  nlinarith only [mul_le_mul_of_nonneg_left (add_one_le_exp (2*p)) (by linarith : 0 ≤ 1-p),
    mul_nonneg h (by linarith : 0 ≤ 1-2*p)]

theorem clear_lb {p : A → ℝ} (v : ∀ i, 0 ≤ p i ∧ p i ≤ 1)
    (h : ∀ i,p i ≤ 1/2) (I : Finset A) :
    exp (-2*∑ i ∈ I,p i) ≤ (product (fun i => bern _ (v i))).pr
      (fun x => ∀ i ∈ I,x i=false) := by
  rw [all_part _ I (fun _ y => y=false),mul_sum,exp_sum]
  exact prod_le_prod₀ (fun _ _ => (exp_pos _).le) (fun i _ => by
    rw [bern_prob];exact avoid_lower (v i).1 (h i))

theorem clear_ub (h : 0 ≤ p ∧ p ≤ 1) (I : Finset A) :
    (product (fun _ : A => bern _ h)).pr (fun x => ∀ i ∈ I,x i=false) ≤
      exp (-(I.card:ℝ)*p) := by
  rw [all_part _ I (fun _ y => y=false),neg_mul,←mul_neg,exp_nat_mul]
  simp_rw [bern_prob]
  rw [prod_const]
  exact pow_le_pow_left₀ (sub_nonneg.mpr h.2) (by linarith [add_one_le_exp (-p)]) _

theorem one_high (h : 0 ≤ p ∧ p ≤ 1) :
    (bern p h).avg (fun x => exp (obs x / 2)) ≤ exp p := by
  rw [bern_avg]
  have v : exp (1/2) ≤ 2 := by
    have r : 1/2 ≤ (exp (1/2))⁻¹ := by
      rw [←exp_neg];linarith [add_one_le_exp (-(1/2:ℝ))]
    rwa [←one_div,le_div_iff₀ (exp_pos _),div_mul_eq_mul_div,one_mul,
      div_le_iff₀ (by norm_num : (0:ℝ)<2),one_mul] at r
  simp only [obs,↓reduceIte,Bool.false_eq_true,zero_div,exp_zero,mul_one]
  linarith only [mul_le_mul_of_nonneg_left v h.1,add_one_le_exp p]

theorem many_bern (h : 0 ≤ p ∧ p ≤ 1) :
    (product (fun _ : A => bern _ h)).pr (fun x => 4*p*Fintype.card A < count x) ≤
      exp (-p*Fintype.card A) := by
  have a : (product (fun _ : A => bern _ h)).avg (fun x => exp (count x / 2)) ≤
      exp (p*Fintype.card A) := by
    simp only [count,div_eq_mul_inv,sum_mul,exp_sum]
    rw [product_avg _ (fun _ : A => fun x => exp (obs x * 2⁻¹)),prod_const,card_univ,
      mul_comm p,exp_nat_mul]
    apply pow_le_pow_left₀ (sum_nonneg (fun _ _ => mul_nonneg (Law.nonneg ..) (exp_pos _).le))
    simpa only [div_eq_mul_inv,Law.avg] using one_high h
  refine (pr_exp (p:=2*p*Fintype.card A) (fun x => count x / 2) ?_).trans
    ((mul_le_mul_of_nonneg_right a (exp_pos _).le).trans_eq ?_)
  · intro x e
    linarith
  rw [← exp_add]
  congr 1
  ring

end
end EpsNets3D.Transversals.Exchange
