module

public import EpsNetsAnalysis.Transversals.W.Collect
public import EpsNetsAnalysis.Transversals.W.Independent

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def direct (z : Stops l) (m : Book I) (S T : I) :=
  ∑ k ∈ range g.D, ∑ j ∈ range g.D, ∑ p, ∑ q, bill z m k j S T p q

variable {m : Book I}

theorem direct_pos (a : Plan z m) (S T) : 0 ≤ direct z m S T :=
  sum_nonneg fun _ _ => sum_nonneg fun _ _ =>
    sum_nonneg fun _ _ => sum_nonneg fun _ _ => bill_pos a _ _ _ _ _ _

theorem direct_limit (a : Plan z m) :
    (∑ S, ∑ T, direct z m S T) ≤ 896 * (Fintype.card I:ℝ) := by
  apply le_trans _ (due_limit a)
  rw [sum_comm]
  apply le_of_eq
  refine sum_congr rfl fun T _ => ?_
  unfold direct due
  rw [sum_comm]
  exact sum_congr rfl fun _ _ => sum_comm

theorem prod_chance (l : Labels g) (m : Book I) (S T) :
    (∑ r ∈ range (5*g.D), prob l m r S * prob l m r T) =
    ∑ k ∈ range g.D, ∑ j ∈ range g.D, ∑ p, ∑ q, joined l m k j S T p q := by
  unfold prob joined
  simp_rw [sum_mul,mul_sum]
  rw [sum_comm]
  apply sum_congr rfl
  intro k _
  rw [sum_comm]
  rw [sum_comm (s := range g.D) (t := (univ : Finset Kind))]
  apply sum_congr rfl
  intro p _
  rw [sum_comm]
  exact sum_congr rfl fun _ _ => sum_comm

theorem direct_pair (a : Plan z m) {S T} (u : g.Touch S T) :
    (∑ r ∈ range (5*g.D), prob l m r S * prob l m r T) ≤
      direct z m S T + direct z m T S := by
  have rev : direct z m T S =
      ∑ k ∈ range g.D, ∑ j ∈ range g.D, ∑ p, ∑ q, bill z m j k T S q p := by
    unfold direct
    rw [sum_comm]
    exact sum_congr rfl fun _ _ => sum_congr rfl fun _ _ => sum_comm
  rw [prod_chance,rev]
  unfold direct
  simp_rw [← sum_add_distrib]
  exact sum_le_sum fun _ _ => sum_le_sum fun _ _ =>
    sum_le_sum fun _ _ => sum_le_sum fun _ _ => pay_pair a u _ _ _ _

theorem edge_limit (a : Plan z m) (S T) :
    (∑ r ∈ range (5*g.D),
      gate (g.Touch S T) (∏ i ∈ ({S,T} : Finset I), prob l m r i)) ≤
      gate (S = T) 1 + (direct z m S T + direct z m T S) := by
  rw [← gate_sum]
  by_cases h : g.Touch S T
  · rw [gate_on h]
    by_cases e : S = T
    · subst T
      simp only [insert_eq_of_mem,mem_singleton,prod_singleton,prob_sum a,gate_on True.intro]
      exact le_add_of_nonneg_right (add_nonneg (direct_pos a _ _) (direct_pos a _ _))
    simp only [prod_insert (show S ∉ ({T} : Finset I) by simpa using e),
      prod_singleton,gate_off e,zero_add]
    exact direct_pair a h
  rw [gate_off h]
  exact add_nonneg (gate_nonneg _ zero_le_one) (add_nonneg (direct_pos a _ _) (direct_pos a _ _))

theorem expected_contacts (a : Plan z m) :
    (∑ r ∈ range (5*g.D), ∑ Z, draw (prob l m r) Z * g.X.contacts g.Y Z) ≤
      1793*(Fintype.card I:ℝ) := by
  simp_rw [draw_contacts]
  rw [sum_comm]
  have cap (S) :
      (∑ r ∈ range (5*g.D), ∑ T, gate (g.Touch S T)
          (∏ i ∈ ({S,T} : Finset I), prob l m r i)) ≤
        1 + ((∑ T, direct z m S T) + ∑ T, direct z m T S) := by
    rw [sum_comm]
    apply le_trans (sum_le_sum fun T _ => edge_limit a S T)
    rw [sum_add_distrib,sum_add_distrib]
    have cut : (univ.filter fun T => S = T) = ({S} : Finset I) := by ext; simp [eq_comm]
    rw [sum_gate,cut,card_singleton,Nat.cast_one,mul_one]
  apply le_trans (sum_le_sum fun S _ => cap S)
  rw [sum_add_distrib,sum_add_distrib,sum_const,card_univ,nsmul_eq_mul,mul_one]
  have h := direct_limit a
  have h' := h
  rw [sum_comm] at h'
  linarith only [h,h']

end
end EpsNets3D.Transversals.W
