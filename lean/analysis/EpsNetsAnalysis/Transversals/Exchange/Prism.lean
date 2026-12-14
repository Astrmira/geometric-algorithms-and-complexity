module

public import EpsNetsAnalysis.Transversals.Exchange.Orbit
public import EpsNetsAnalysis.Transversals.Exchange.LayerAvg

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A : Type} [Fintype A] [DecidableEq A]

theorem turn_grid (P : A → Law Bool) (f : Rows A q → ℝ) :
    (trial P q).avg f =
      (product (fun _ : Fin q => product P)).avg (fun z => f (fun j i => z i j)) := by
  let e : Rows A q ≃ (Fin q → A → Bool) :=
    ⟨fun z i j => z j i,fun z j i => z i j,fun _ => rfl,fun _ => rfl⟩
  refine Fintype.sum_equiv e _ _ fun z => ?_
  simp only [e,trial,product,Equiv.coe_fn_mk]
  rw [Finset.prod_comm (f:=fun i j => (P i).mass (z i j))]

def damage (e : m*(4*l)=n) (z : Rows (Layer H n) q) := ∑ i, layerLoss e (fun j => z j i)

theorem hot_damage (e : m*(4*l)=n) (h : 0 ≤ t) :
    Rising (fun z : Rows (Layer H n) q => exp (t*damage e z)) := by
  intro x y r
  rw [exp_le_exp]
  exact mul_le_mul_of_nonneg_left (sum_le_sum fun i _ =>
    loss_mono e (fun j => r j i)) h

theorem damage_avg (e : m*(4*(H*k))=n) {f : Layer H n → ℝ} (w : ∀ i,0 ≤ f i ∧ f i ≤ 1)
    (v : ∀ i,f i ≤ 1/2) (a : 256*exp t ≤ H) (b : 0 < k) (c : 0 < t) (q : ℕ) :
    (trial (fun i => bern _ (w i)) q).avg (fun z => exp (temp H k t * damage e z)) ≤
      exp (q * (temp H k t * ((Fintype.card (Layer H n):ℝ)/16 + tax H k t * ∑ i,f i))) := by
  rw [turn_grid,exp_nat_mul]
  conv_lhs => arg 2;ext z;unfold damage;rw [mul_sum,exp_sum]
  rw [product_avg _ (fun _ : Fin q => fun y => exp (temp H k t * layerLoss e y)),
    prod_const,card_univ,Fintype.card_fin]
  exact pow_le_pow_left₀ (sum_nonneg (fun _ _ => mul_nonneg (Law.nonneg ..) (exp_pos _).le))
    (layer_avg e w v a b c) _

end
end EpsNets3D.Transversals.Exchange
