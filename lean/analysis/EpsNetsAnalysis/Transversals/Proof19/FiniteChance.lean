module

public import EpsNetsAnalysis.Transversals.Proof19.ClosedMoment

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

def chance (p : I → Prop) := avg fun i => if p i then 1 else 0

theorem chance_nonneg (p : I → Prop) : 0 ≤ chance p := by
  unfold chance avg
  simp only [sum_boole]
  positivity

theorem complement [Nonempty I] (p : I → Prop) : chance (fun i => ¬p i) = 1-chance p := by
  have t : 0 < (Fintype.card I : ℝ) := Nat.cast_pos.mpr Fintype.card_pos
  apply eq_sub_of_add_eq
  unfold chance avg
  rw [←add_div, ←sum_add_distrib]
  apply (div_eq_iff t.ne').mpr
  rw [one_mul,←nsmul_one (A:=ℝ),←card_univ,←sum_const]
  apply sum_congr rfl;intro i _
  by_cases h : p i <;> simp [h]

theorem union {A : Type} (s : Finset A) (p : A → I → Prop) :
    chance (fun i => ∃ a ∈ s, p a i) ≤ ∑ a ∈ s, chance (p a) := by
  unfold chance avg
  rw [←sum_div,sum_comm (s:=s)]
  apply div_le_div_of_nonneg_right _ (by positivity)
  refine sum_le_sum fun i _ => ?_
  split
  next h =>
    obtain ⟨a,t,r⟩ := h
    exact (show (1:ℝ) ≤ if p a i then 1 else 0 by simp [r]).trans
      (single_le_sum (f:=fun b => if p b i then (1:ℝ) else 0) (fun b _ => by split <;> simp) t)
  exact sum_nonneg fun _ _ => by split <;> simp

theorem either (p q : I → Prop) : chance (fun i => p i ∨ q i) ≤ chance p + chance q := by
  unfold chance avg
  rw [←add_div,←sum_add_distrib]
  apply div_le_div_of_nonneg_right _ (by positivity)
  refine sum_le_sum fun i _ => ?_
  by_cases a : p i <;> by_cases b : q i <;> simp [a,b]

theorem avoid [Nonempty I] {p : I → Prop} (h : chance p < 1) : ∃ i, ¬p i := by
  by_contra! v
  simp [chance,v] at h

theorem iid [DecidableEq J] (p : J → I → Prop) :
    chance (fun a : J → I => ∀ j, p j (a j)) = ∏ j, chance (p j) := by
  unfold chance avg
  rw [prod_div_distrib,prod_const,card_univ,Fintype.card_fun,Nat.cast_pow,Fintype.prod_sum]
  simp only [Fintype.prod_boole]
  congr 1
  apply sum_congr rfl;intro a _; split_ifs <;> rfl

end
end EpsNets3D.Transversals.Hard.Sample
