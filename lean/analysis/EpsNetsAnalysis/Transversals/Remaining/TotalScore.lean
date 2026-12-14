module

public import EpsNetsAnalysis.Transversals.Remaining.CombineWords

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

variable [Fintype T] (x : V → Bool) (u : E → Fin (2*g) → Bool) (z : T → CellV g → Bool)

theorem line_total :
    (∑ e, size (u e)) + (∑ t, ∑ i, (z t (port g i)).toNat) ≤
    Fintype.card E * (6*g) + crossing G x +
    (∑ e, ∑ l, lineLoss (x (G.left e)) (x (G.right e)) (u e) (carried D z e) l) := by
  have h := sum_le_sum (s:=univ) fun e _ =>
    charge (x (G.left e)) (x (G.right e)) (u e) (carried D z e)
  rw [sum_add_distrib,carried_size,sum_add_distrib,sum_add_distrib,sum_const,card_univ,
    smul_eq_mul] at h
  exact h

omit [Fintype V] [Fintype E] in
theorem cell_total :
    (∑ t, size (z t)) + 2*Fintype.card T ≤
    Fintype.card T * (8*sheets g) + (∑ t, ∑ i, (z t (port g i)).toNat) +
    (∑ t, errors (cell g) (z t)) := by
  have h := sum_le_sum (s:=univ) fun t _ => cell_bound (z t)
  rw [sum_add_distrib,sum_add_distrib,sum_add_distrib,sum_const,sum_const,card_univ,
    smul_eq_mul,smul_eq_mul,mul_comm (Fintype.card T) 2] at h
  exact h

theorem total_score {k : ℕ} (a : Bounded G k) (y : Column V E T g → Bool) :
    size y + 2*Fintype.card T ≤
    Fintype.card T * (8*sheets g) + Fintype.card E * (6*g) + Fintype.card V + 2*k +
    errors (matrix G D) y := by
  let x' := fun v => y (source v)
  let u' := fun e i => y (lane e i)
  let z' := fun t v => y (group t v)
  have i : assign x' u' z' = y := assign_all y
  rw [← i,assign_size,assign_cost]
  have b := cut_bound a x'
  have t := line_total G D x' u' z'
  have s := cell_total z'
  omega

end
end EpsNets3D.Transversals.LongGap
