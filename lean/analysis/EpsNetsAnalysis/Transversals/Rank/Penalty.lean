module

public import EpsNetsAnalysis.Transversals.Rank.Law
public import EpsNetsAnalysis.Transversals.Rank.Conditional
public import EpsNetsAnalysis.Transversals.Rank.Symmetric

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

theorem mean_layer (k : ℕ) (f : Act I) :
    mean (slice I k) f = (∑ T ∈ slice I k,f T) / ways (Fintype.card I) k := by
  rw [mean,card_slice];rfl

theorem layer_cost (u : k ≤ Fintype.card I) :
    avg (slice I k) cost = (k:ℝ) := by
  rw [avg_eval]
  exact mean_eq (slice_ne _ u) (fun S g => by rw [cost,slice_mem.mp g])

theorem penalty (e : Finset I) (l : ℕ) (f : Act I) :
    -normSq ((univ\e).powersetCard l) l f ≤
      avg (slice I l) (demand e*f^2) := by
  rw [avg_eval,mean_layer,normSq,←neg_div]
  refine div_le_div_of_nonneg_right ?_ (ways_nonneg ..)
  have z : (univ\e).powersetCard l = (slice I l).filter (Disjoint e) := by
    ext S
    simp [subset_sdiff,disjoint_comm,and_comm]
  rw [z,sum_filter,←sum_neg_distrib]
  apply sum_le_sum
  intro S _
  rw [Pi.mul_apply,Pi.pow_apply,demand_apply]
  split
  next b => rw [disjoint_iff_inter_eq_empty.mp b];simp
  next b =>
    have a : 1 ≤ ((e∩S).card:ℝ) := by
      exact_mod_cast card_pos.mpr (nonempty_iff_ne_empty.mpr (mt disjoint_iff_inter_eq_empty.mpr b))
    rw [neg_zero]
    exact mul_nonneg (sub_nonneg.mpr a) (sq_nonneg _)

theorem gains (e : Layer I k) (l : 1 ≤ k) (a : k ≤ Fintype.card I) (m : ℕ) (f : Act I) :
    ((m:ℝ)-k) * mean (slice I m) (f^2) ≤
      avg (slice I m) (demand e.val*f^2) := by
  rw [avg_eval,←mean_mul]
  apply mean_le
  intro T u
  apply mul_le_mul_of_nonneg_right _ (sq_nonneg _)
  have q := card_le_univ (e.val ∪ T)
  have g := card_union_add_card_inter e.val T
  rw [e.property,slice_mem.mp u] at g
  have y : m+1 ≤ (e.val∩T).card+k := by omega
  rw [demand_apply]
  linarith [show (m:ℝ)+1 ≤ (e.val∩T).card+k by exact_mod_cast y]

end
end EpsNets3D.Transversals.Rank
