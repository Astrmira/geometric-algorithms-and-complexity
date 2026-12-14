module

public import EpsNetsAnalysis.Transversals.Exchange.Round
public import EpsNetsAnalysis.Transversals.Exchange.Even

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


def penalty (π : Turns H) (z : Cube H → Bool) : ℝ :=
  if ¬full π z then Fintype.card (Cube H) else 0

def single (H : ℕ) : Round (Cube H) (Turns H) where
  stage := ⟨Law.uniform _, circuit, penalty, by intro x y;unfold penalty;split <;> positivity⟩
  loss := cost

theorem thin_flag (c : Cube H → Mark) (h : thin (active c)) : thin (flag c) := by
  intro i
  apply le_trans _ (h i)
  unfold count
  apply sum_le_sum
  intro j _
  cases e : c (j,i) <;> simp [row,flag,active,e,obs]

theorem mid_count (π : Turns H) (z : Cube H → Mark) :
    (∑ i,count (flag (mid (fun j => shuffle (π j)) z i))) = count (flag z) := by
  have a := Equiv.sum_comp (first (fun j => shuffle (π j))).symm (fun u => obs (flag z u))
  rw [Fintype.sum_prod_type] at a
  exact a

theorem circuit_cost (h : Keys H k) (π : Turns H) (c : Cube H → Mark)
    (s : Cube H → ℕ) (g : full π (active c)) :
    k*(Fintype.card (Cube H):ℝ) ≤ k*cost k π (flag c) +
      64*H*(k*count (flag c) + (circuit π).earned c s) := by
  let G := fun j => shuffle (π j)
  have a (i) := layer_cost h.boxes_eq (mid G c i) (step G c s i) k
    (g.2 k h i).1 (g.2 k h i).2
  have b := sum_le_sum (s:=univ) (fun i _ => a i)
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul,sum_add_distrib,←mul_sum,←mul_sum,
    sum_add_distrib,←mul_sum,mid_count] at b
  rw [volume_eq,Nat.cast_mul,mul_left_comm,cost,dite_eq_left ⟨h,thin_flag c g.1⟩,
    circuit,earned_chain]
  apply b.trans
  apply add_le_add le_rfl
  apply mul_le_mul_of_nonneg_left _ (by positivity)
  exact add_le_add le_rfl (le_add_of_nonneg_left (sum_nonneg fun _ _ => Chip.earned_pos ..))

theorem single_net (h : Keys H k) (π : Turns H) (c : Cube H → Mark) (s : Cube H → ℕ) :
    (k:ℝ)*1*Fintype.card (Cube H) ≤ (single H).net H k 1 π c s := by
  simp only [single,Round.net,Nat.cast_one,mul_one]
  by_cases u : full π (active c)
  · rw [penalty,ite_eq_right (not_not.mpr u),zero_add]
    exact circuit_cost h π c s u
  rw [penalty,ite_eq_left u]
  exact le_add_of_le_of_nonneg (mul_le_mul_of_nonneg_left
      (le_add_of_nonneg_right (cost_pos ..)) (by positivity))
    (mul_nonneg (by positivity)
      (add_nonneg (mul_nonneg (by positivity) (count_pos _)) (Chip.earned_pos ..)))

theorem single_valid (g : Scale H t) (u : risk H ≤ 1/32) : (single H).Valid H 1 t g.basic := by
  refine ⟨by rw [pow_one,volume],legal_circuit _ _ _,?_,?_,?_⟩
  · intro π
    let P := product (fun _ : Cube H => bits g.basic)
    have a : P.avg (penalty π) = P.pr (fun z => ¬full π z)*Fintype.card (Cube H) := by
      rw [Law.pr,←Law.avg_right]
      congr 1
      ext z
      simp only [penalty,ite_mul,one_mul,zero_mul]
    rw [Nat.cast_one]
    exact a.le.trans (mul_le_mul_of_nonneg_right ((full_prob g.basic π).trans u) (by positivity))
  · intro k h z
    simp only [single,Round.bound,Nat.cast_one,one_mul,mul_sub,exp_sub,div_eq_mul_inv]
    rw [Law.avg_right,←div_eq_mul_inv,div_le_one (exp_pos _)]
    exact cost_avg g h z
  intro k h x c s
  rw [Nat.cast_one]
  exact single_net h x c s

end
end EpsNets3D.Transversals.Exchange
