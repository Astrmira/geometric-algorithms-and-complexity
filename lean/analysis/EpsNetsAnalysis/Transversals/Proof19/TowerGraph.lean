module

public import EpsNetsAnalysis.Transversals.Proof19.TowerSupport

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : Node I J K → Space d} {s : V}
variable [Fintype I] [Fintype J] [Fintype K]

def policy : Node I J K → Finset I → Finset (Node I J K)
  | .inl s, _ => support s
  | .inr _, a => chosen a

theorem Rule.graph_moment [Nonempty J] (b : Rule R x) (w : Relax R t true E) :
    Relax (directed x) t true (push (batch policy) E) := by
  refine Send.lift (simple ?_) (copies ?_) w
  · rintro (s|r)
    · exact (fixed _ (b.fixed_cover s) R).1
    exact simple_sol
  rintro (s|r)
  · exact (fixed _ (b.fixed_cover s) R).2
  exact b.copy r

theorem price (a : State E t) :
    push (batch (policy (J:=J) (K:=K))) E cost =
      ((Fintype.card (Block I J):ℝ)^2 + Fintype.card K) +
      Fintype.card K * (E cost + 1) := by
  rw [batch_cost,Fintype.sum_sum_type]
  have f (s : Block I J) :
      push (policy (K:=K) (.inl s)) E cost = ((support (K:=K) s).card:ℝ) := fixed_cost _ a
  have g (r : K) : push (policy (J:=J) (.inr r)) E cost = E cost + 1 := sol_cost a
  simp only [f,g,sum_const,card_univ,nsmul_eq_mul,←Nat.cast_sum,support_mass]
  push_cast
  rfl

theorem Rule.interval [Nonempty J] (b : Rule R x) (v : Solvable R) :
    Fintype.card K*(opt R+1) ≤ opt (graph x) ∧
    opt (graph x) ≤ Fintype.card (Block I J)^2 + Fintype.card K + Fintype.card K*(opt R+1) := by
  rw [graph_cost b.distinct,Fintype.sum_sum_type]
  have y (r : K) : opt (outgoing x (.inr r)) = opt R+1 := b.exact v r
  simp only [y,sum_const,card_univ,smul_eq_mul,le_add_iff_nonneg_left,Nat.zero_le,true_and]
  apply Nat.add_le_add_right
  rw [←support_mass]
  exact sum_le_sum (fun s _ => (b.fixed_cover s).opt_le)

end
end EpsNets3D.Transversals.Hard.Tower
