module

public import EpsNetsAnalysis.Transversals.Exchange.Beam
public import EpsNetsAnalysis.Transversals.Exchange.Tails

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable {A B Ω : Type} [Fintype A] [DecidableEq A] [Fintype Ω]

theorem rare_exp (Q : Law Ω) (E : Ω → Prop) (a : Q.pr E ≤ exp (-31*t)) :
    Q.avg (fun x => exp (if E x then 16*t else 0)) ≤ exp (exp (-15*t)) := by
  rw [exp_event]
  have c := mul_le_mul_of_nonneg_right a (exp_pos (16*t)).le
  rw [←exp_add,show -31*t+16*t = -15*t by ring] at c
  linarith only [c,Q.pr_pos E,add_one_le_exp (exp (-15*t))]

theorem rare_many (P : A → Law Bool) (I : Finset B) (s : B → Finset A)
    (G : B → (A → Bool) → Prop) (d : Pairwise fun i j => Disjoint (s i) (s j))
    (a : ∀ i, Depends (s i) (G i)) (b : ∀ i, (product P).pr (G i) ≤ exp (-31*t))
    (_v : 0 ≤ t) (q : I.card * exp (-15*t) ≤ 1) (r : 1 ≤ H) (l : 1 ≤ t) :
    (product P).pr (fun x => H ≤ (I.filter (fun i => G i x)).card) ≤ exp (-2*H) := by
  let f := fun i x => if G i x then 16*t else 0
  have e (i) : Depends (s i) (fun x => exp (f i x)) := by
    intro x y u
    dsimp only [f]
    rw [a i x y u]
  have u : (product P).avg (fun x => exp (∑ i ∈ I, f i x)) ≤ exp 1 := by
    simp_rw [exp_sum]
    rw [separate P I s (fun i x => exp (f i x)) d e]
    apply le_trans (prod_le_prod₀ (fun _ _ => sum_nonneg fun _ _ =>
      mul_nonneg (Law.nonneg ..) (exp_pos _).le) (fun i _ => rare_exp _ _ (b i)))
    rw [prod_const,←exp_nat_mul]
    exact exp_le_exp.mpr q
  refine (pr_exp (p:=H*(16*t)) (fun x => ∑ i ∈ I,f i x) ?_).trans
    ((mul_le_mul_of_nonneg_right u (exp_pos _).le).trans ?_)
  · intro x h
    unfold f
    rw [←sum_filter,sum_const,nsmul_eq_mul]
    exact mul_le_mul_of_nonneg_right (Nat.cast_le.mpr h) (by positivity)
  rw [←exp_add,exp_le_exp]
  have s : 1 ≤ (H:ℝ) := by exact_mod_cast r
  linarith only [s,mul_le_mul_of_nonneg_left l (Nat.cast_nonneg (α:=ℝ) H)]

end
end EpsNets3D.Transversals.Exchange
