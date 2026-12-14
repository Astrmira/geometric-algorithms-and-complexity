module

public import EpsNetsAnalysis.Transversals.Exchange.Heat

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


theorem layer_avg (e : m*(4*(H*k))=n) {f : Layer H n → ℝ} (w : ∀ i,0 ≤ f i ∧ f i ≤ 1)
    (v : ∀ i,f i ≤ 1/2) (a : 256*exp t ≤ H) (b : 0 < k) (c : 0 < t) :
    (product (fun i => bern _ (w i))).avg (fun y => exp (temp H k t * layerLoss e y)) ≤
      exp (temp H k t * ((Fintype.card (Layer H n):ℝ)/16 + tax H k t * ∑ i,f i)) := by
  simp only [layerLoss]
  conv_lhs => arg 2; ext y; rw [mul_sum,exp_sum]
  rw [separate _ _ _ (fun i y => exp (temp H k t * fault (boxes e i) y))
    (regions H e) (fun i => fault_dep _ _)]
  refine le_trans (prod_le_prod₀ (fun _ _ => sum_nonneg fun _ _ =>
    mul_nonneg (Law.nonneg ..) (exp_pos _).le) (fun i _ => fault_avg _ w v a b c)) ?_
  have h : 0 < H := by exact_mod_cast (show (0:ℝ) < H from lt_of_lt_of_le (by positivity) a)
  have z : ∑ i, toll (boxes e i) f ≤ ∑ i,f i :=
    sum_disjoint (regions H e) (fun _ => subset_univ _) (fun i => (w i).1)
  have eq : m*(weight H t/16) = temp H k t * ((Fintype.card (Layer H n):ℝ)/16) := by
    rw [←temp_weight h b]
    simp only [Layer,Fintype.card_prod,Fintype.card_fin,←e]
    push_cast
    ring
  rw [←exp_sum,exp_le_exp,sum_add_distrib,sum_const,card_univ,Fintype.card_fin,
    nsmul_eq_mul,eq,←mul_sum,←mul_sum]
  simp only [mul_add]
  exact add_le_add le_rfl (mul_le_mul_of_nonneg_left
    (mul_le_mul_of_nonneg_left z (tax_pos _ _ c)) (temp_pos h b _).le)

theorem loss_mono (e : m*(4*l)=n) {y z : Layer H n → Bool}
    (g : ∀ i,y i = true → z i = true) : layerLoss e y ≤ layerLoss e z := by
  apply sum_le_sum
  intro i _
  by_cases h : fails (boxes e i) y
  · simp [fault,h,fails_mono _ g h]
  simpa only [fault,ite_eq_right h] using fault_pos (boxes e i) z

end
end EpsNets3D.Transversals.Exchange
