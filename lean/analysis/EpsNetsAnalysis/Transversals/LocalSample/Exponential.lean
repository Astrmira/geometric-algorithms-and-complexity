module

public import EpsNetsAnalysis.Transversals.Shallow.Lifts
public import EpsNetsAnalysis.Transversals.FiniteLaw.Joint

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


theorem exp_line (a : 0 ≤ s) (b : s ≤ 1/2) : exp s ≤ 1+2*s := by
  have v := mul_le_mul_of_nonneg_left (add_one_le_exp (-s)) (show 0 ≤ 1+2*s by positivity)
  rw [exp_neg,←div_eq_mul_inv] at v
  have r : 1 ≤ (1+2*s)/exp s := by nlinarith
  rwa [le_div_iff₀ (exp_pos _),one_mul] at r

theorem one (P : Law I) (U : Finset I) (a : 0 ≤ s) (b : s ≤ 1/2) :
    P.avg (fun i => exp (s*bit U i)) ≤ exp (2*s*mass P U) := by
  apply le_trans _ (add_one_le_exp _)
  rw [←bit_mass,←Law.avg_mul,←P.avg_const 1,←Law.avg_add]
  apply Law.avg_le
  intro i
  by_cases c : i ∈ U
  · simpa [bit,c,add_comm] using exp_line a b
  simp [bit,c]

theorem panel_exp (P : Law I) (U : Finset I) (m : ℕ) (a : 0 ≤ s) (b : s ≤ 1/2) :
    (iid m P).avg (fun x => exp (s*(panel x U).card)) ≤ exp (m*(2*s*mass P U)) := by
  simp_rw [panel_size,mul_sum,Real.exp_sum]
  rw [iid,product_avg _ (fun _ : Fin m => fun i => exp (s*bit U i)),prod_const,card_univ,
    Fintype.card_fin,exp_nat_mul]
  exact pow_le_pow_left₀ (sum_nonneg (fun _ _ => mul_nonneg (Law.nonneg ..) (exp_pos _).le))
    (one P U a b) _

omit [Fintype I] in
theorem pool_total (z : Pair I m) (U : Finset I) :
    ((panel (pool z) U).card:ℝ) = (panel z.1 U).card + ((panel z.2 U).card:ℝ) := by
  simp only [panel_size,Fintype.sum_prod_type,Fintype.sum_bool,pool,↓reduceIte,Bool.false_eq_true]
  exact add_comm ..

theorem pool_exp (P : Law I) (U : Finset I) (m : ℕ) (a : 0 ≤ s) (b : s ≤ 1/2) :
    (both P m).avg (fun z => exp (s*(panel (pool z) U).card)) ≤ exp (4*m*s*mass P U) := by
  simp_rw [pool_total,mul_add,exp_add]
  rw [both_avg]
  simp only [Law.avg_mul]
  rw [Law.avg_right]
  have v := panel_exp P U m a b
  have pos : 0 ≤ (iid m P).avg (fun x => exp (s*(panel x U).card)) :=
    sum_nonneg (fun _ _ => mul_nonneg (Law.nonneg ..) (exp_pos _).le)
  refine (mul_le_mul v v pos (exp_pos _).le).trans_eq ?_
  rw [←exp_add]
  congr 1
  ring

end
end EpsNets3D.Transversals.LocalSample
