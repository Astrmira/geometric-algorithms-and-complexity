module

public import EpsNetsAnalysis.Transversals.Exchange.Single
public import EpsNetsAnalysis.Transversals.Exchange.Joined

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


theorem many_rounds (g : Scale H t) (u : risk H ≤ 1/32) (a : 0 < d) :
    ∃ (A Ω : Type) (_ : Fintype A) (_ : DecidableEq A) (_ : Fintype Ω) (G : Round A Ω),
      G.Valid H d t g.basic := by
  induction d, a using Nat.le_induction with
  | base => exact ⟨Cube H,Turns H,inferInstance,inferInstance,inferInstance,_,single_valid g u⟩
  | succ i _ ih =>
    obtain ⟨A,Ω,f,l,p,G,h⟩ := ih
    exact ⟨A × Cube H,(Cube H → Ω) × (A → Turns H),inferInstance,inferInstance,
      inferInstance,_,h.join (single_valid g u)⟩

theorem tilt_sum (A : Type) [Fintype A] [DecidableEq A] (p : ℝ) :
    ∑ z : A → Bool, exp (-p*count z) ≤ exp (Fintype.card A * exp (-p)) := by
  have c : ∑ b : Bool, exp (-p*obs b) ≤ exp (exp (-p)) := by
    simp only [Fintype.sum_bool,obs,↓reduceIte,Bool.false_eq_true,mul_one,mul_zero,exp_zero]
    linarith only [add_one_le_exp (exp (-p))]
  unfold count
  simp_rw [mul_sum,exp_sum]
  rw [←Fintype.prod_sum (fun _ : A => fun b : Bool => exp (-p*obs b)),
    prod_const,card_univ,exp_nat_mul]
  exact pow_le_pow_left₀ (sum_nonneg fun _ _ => (exp_pos _).le) c _

theorem tilted (P : Law Ω) (Z : (A → Bool) → Ω → ℝ) (p : ℝ)
    (h : ∀ z,P.avg (fun x => exp (Z z x)) ≤ 1) :
    P.avg (fun x => ∑ z,exp (Z z x - p*count z)) ≤ exp (Fintype.card A * exp (-p)) := by
  rw [Law.avg_sum]
  apply le_trans _ (tilt_sum A p)
  apply sum_le_sum
  intro z _
  simp_rw [sub_eq_add_neg,←neg_mul,exp_add]
  rw [Law.avg_right]
  exact mul_le_of_le_one_left (exp_pos _).le (h z)

theorem all_keys (P : Law Ω) (Z : ℕ → (A → Bool) → Ω → ℝ) (p : ℝ)
    (h : ∀ k,Keys H k → ∀ z,P.avg (fun x => exp (Z k z x)) ≤ 1) :
    ∃ x,∀ k,Keys H k → ∀ z,Z k z x ≤ p*count z + Fintype.card A * exp (-p) + H := by
  let F := fun k x => ∑ z,exp (Z k z x-p*count z)
  have u : P.avg (fun x => ∑ k ∈ keys H,F k x) ≤
      exp (Fintype.card A * exp (-p) + H) := by
    rw [Law.avg_sum,exp_add,mul_comm]
    refine le_trans (sum_le_sum (s:=keys H) fun k a => tilted P _ p (h k (key_mem.mp a))) ?_
    rw [sum_const,nsmul_eq_mul]
    exact mul_le_mul_of_nonneg_right ((key_num H).trans (add_one_le_exp _)) (exp_pos _).le
  obtain ⟨x,a⟩ := P.avg_exists u
  refine ⟨x,fun k s z => ?_⟩
  have r : F k x ≤ exp (Fintype.card A * exp (-p) + H) :=
    (single_le_sum (f:=fun i => F i x) (fun _ _ => sum_nonneg (fun _ _ => (exp_pos _).le))
      (key_mem.mpr s)).trans a
  have v := (single_le_sum (f:=fun y => exp (Z k y x-p*count y))
    (fun _ _ => (exp_pos _).le) (mem_univ z)).trans r
  linarith only [exp_le_exp.mp v]

end
end EpsNets3D.Transversals.Exchange
