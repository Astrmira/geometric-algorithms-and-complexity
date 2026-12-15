module

public import EpsNetsAnalysis.Transversals.Remaining.HitOne

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S : Graph I} {d : Stars.Task I}
  {h : ℕ} {code : I → Fin h → Bool} {B : ℕ}

theorem hit_count (inj : Function.Injective code) (s : d.serve S) :
    Fintype.card (Masks h) * (2*(low d S).card + 3*(high d S).card) ≤
    8 * ∑ m, hits d (team code m) (incident S) := by
  have k := sum_le_sum (s:=univ) (fun v _ => site_value inj s v)
  rw [← mul_sum,← mul_sum,sum_comm (s:=univ) (t:=univ) (f:=fun v m => seen d S v (team code m))] at k
  have a : ∑ v, weightAt d S v = 2*(low d S).card + 3*(high d S).card := by
    simp only [weightAt,sum_add_distrib,← sum_filter,filter_mem_eq_inter,univ_inter,
      sum_const,smul_eq_mul,mul_comm]
  have b (C : Finset I) : ∑ v, seen d S v C = hits d C (incident S) := by
    simp [hits_card,seen]
  simp_rw [a,b] at k
  exact k

theorem paid_sum (code : I → Fin h → Bool) (d : Stars.Task I) (S : Graph I) :
    2*∑ m, charged d S (team code m) = Fintype.card (Masks h)*d.slack S := by
  have a (m : Masks h) : charged d S (team code m) =
      ∑ v, (if v ∈ team code m then (1:ℕ) else 0)*d.surplus S v := by
    simp [charged,ite_mul]
  simp_rw [a]
  rw [sum_comm,mul_sum,Stars.Task.slack,mul_sum]
  refine sum_congr rfl fun v _ => ?_
  rw [← sum_mul,← mul_assoc,half]

theorem crossing (inj : Function.Injective code) (s : d.serve S)
    (c : ∀ m, Gain d S B (team code m)) :
    40*B + 20*d.slack S + 6*(low d S).card + 9*(high d S).card ≤ 80*S.card := by
  have g := hit_count inj s
  have p := paid_sum code d S
  unfold Gain at c
  have q := sum_le_sum (s:=univ) (fun m _ => c m)
  simp only [sum_add_distrib,← mul_sum,sum_const,smul_eq_mul,card_univ] at q
  have n : 0 < Fintype.card (Masks h) := Fintype.card_pos
  apply Nat.le_of_mul_le_mul_left _ n
  nlinarith only [p,q,g]

end
end EpsNets3D.Transversals.Choice
