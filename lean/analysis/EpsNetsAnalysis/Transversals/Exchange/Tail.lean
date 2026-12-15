module

public import EpsNetsAnalysis.Transversals.Exchange.Independent
public import EpsNetsAnalysis.Transversals.Exchange.Layer

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable {A B Ω : Type} [Fintype Ω]

theorem pr_exp {P : Law Ω} (f : Ω → ℝ) {G : Ω → Prop} (u : ∀ x, G x → p ≤ f x) :
    P.pr G ≤ P.avg (fun x => exp (f x)) * exp (-p) := by
  rw [←Law.avg_right]
  apply Law.avg_le
  intro x
  rw [←exp_add]
  split
  next h => exact one_le_exp_iff.mpr (by linarith [u x h])
  exact (exp_pos _).le

theorem exp_event (P : Law Ω) (G : Ω → Prop) (u : ℝ) :
    P.avg (fun i => exp (if G i then u else 0)) = 1+P.pr G*(exp u - 1) := by
  rw [Law.pr,←Law.avg_right,←P.avg_const 1,←Law.avg_add]
  congr 1
  ext i
  by_cases a : G i <;> simp [a]

theorem decay_event (P : Law Ω) (G : Ω → Prop) :
    P.avg (fun i => exp (if G i then -1 else 0)) ≤ exp (-P.pr G/2) := by
  rw [exp_event]
  have r : exp (-1) ≤ 1/2 := by
    rw [exp_neg,inv_eq_one_div]
    exact one_div_le_one_div_of_le (by norm_num) (by linarith [add_one_le_exp 1])
  linarith only [add_one_le_exp (-P.pr G/2),mul_le_mul_of_nonneg_left r (P.pr_pos G)]

variable [Fintype A] [DecidableEq A]

theorem lower_tail (P : A → Law Bool) (I : Finset B) (s : B → Finset A)
    (G : B → (A → Bool) → Prop) (d : Pairwise fun i j => Disjoint (s i) (s j))
    (a : ∀ i, Depends (s i) (G i)) (k : ℕ) :
    (product P).pr (fun x => (I.filter (fun i => G i x)).card < k) ≤
      exp ((k:ℝ) - (∑ i ∈ I, (product P).pr (G i))/2) := by
  let f := fun i x => if G i x then (-1:ℝ) else 0
  have e (i) : Depends (s i) (fun x => exp (f i x)) := by
    intro x y v
    dsimp only [f]
    rw [a i x y v]
  have l : (product P).avg (fun x => exp (∑ i ∈ I,f i x)) ≤
      exp (-(∑ i ∈ I, (product P).pr (G i))/2) := by
    simp_rw [exp_sum]
    rw [separate P I s (fun i x => exp (f i x)) d e,←sum_neg_distrib,div_eq_mul_inv,sum_mul,exp_sum]
    simp only [←div_eq_mul_inv]
    exact prod_le_prod₀ (fun _ _ => sum_nonneg fun _ _ =>
      mul_nonneg (Law.nonneg ..) (exp_pos _).le) (fun _ _ => decay_event _ _)
  refine (pr_exp (p:=-(k:ℝ)) (fun x => ∑ i ∈ I,f i x) ?_).trans
    ((mul_le_mul_of_nonneg_right l (exp_pos _).le).trans_eq ?_)
  · intro x v
    unfold f
    rw [←sum_filter,sum_const,nsmul_eq_mul,mul_neg_one,neg_le_neg_iff]
    exact_mod_cast v.le
  rw [←exp_add]
  congr 1
  ring

theorem lo_bern (I : Finset A) (h : 0 ≤ p ∧ p ≤ 1) (k : ℕ) :
    (product fun _ : A => bern p h).pr (fun x => (I.filter fun i => x i = true).card < k) ≤
      exp ((k:ℝ) - I.card*p/2) := by
  have r := lower_tail (fun _ : A => bern p h) I (fun i => {i})
    (fun i x => x i=true) (fun _ _ z => disjoint_singleton.mpr z)
    (fun i x y e => by dsimp only; rw [e i (mem_singleton_self _)]) k
  have a (i : A) : (product fun _ : A => bern p h).pr (fun x => x i=true) = p := by
    rw [Law.pr]
    refine Eq.trans (at_one (fun _ : A => bern p h) i
      (fun b => @ite ℝ (b=true) (Classical.propDecidable _) 1 0)) ?_
    simp [bern_avg]
  simp only [a,sum_const,nsmul_eq_mul] at r
  refine le_trans (le_of_eq ?_) r
  congr! 7

end
end EpsNets3D.Transversals.Exchange
