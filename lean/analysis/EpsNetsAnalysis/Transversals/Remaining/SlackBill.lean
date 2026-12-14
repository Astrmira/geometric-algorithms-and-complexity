module

public import EpsNetsAnalysis.Transversals.Remaining.TightRows

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {d : Task I} {S : Graph I}

def Task.waste (d : Task I) (S : Graph I) (v : I) :=
  if 0 < d.surplus S v then (incident S v).card else 0

def Task.credit (d : Task I) (S : Graph I) (v : I) :=
  5*d.surplus S v - d.waste S v

def Task.slack (d : Task I) (S : Graph I) := ∑ v, d.surplus S v
def Task.b (d : Task I) (S : Graph I) := (∑ v, d.credit S v) + (d.twins S).card

theorem Task.baseline (h : d.serve S) :
    (∑ v, d.r v) + d.slack S = 2*S.card := by
  rw [slack,← sum_add_distrib,← (d.simple.mono h.1).total]
  exact sum_congr rfl fun v _ => (balance h v).symm

theorem Task.waste_count (d : Task I) (S : Graph I) :
    ∑ e ∈ S, (d.loose S e).card = ∑ v, d.waste S v := by
  rw [double_count (L:=univ) (fun _ _ => subset_univ _)]
  refine sum_congr rfl fun v _ => ?_
  by_cases p : 0 < d.surplus S v
  · simp [waste,p,loose,incident,meeting]
  simp [waste,p,loose]

theorem Task.split_count (h : d.serve S) :
    (d.tight S).card + (∑ v, d.waste S v) = S.card + (d.twins S).card := by
  have k : ∑ e ∈ S, ((if (d.loose S e).card = 0 then 1 else 0) + (d.loose S e).card) =
      ∑ e ∈ S, (1 + if (d.loose S e).card = 2 then 1 else 0) := by
    refine sum_congr rfl fun e m => ?_
    have u : (d.loose S e).card ≤ 2 :=
      (card_le_card (filter_subset _ _)).trans (d.simple e (h.1 m)).le
    split <;> split <;> omega
  rw [sum_add_distrib,sum_add_distrib,sum_boole,sum_boole,d.waste_count,sum_const] at k
  simpa [tight,twins] using k

omit [Fintype I] in
theorem Task.debit (f : d.four) (h : d.serve S) (v : I) :
    d.credit S v + d.waste S v = 5*d.surplus S v := by
  unfold credit
  apply Nat.sub_add_cancel
  have z := balance h v
  have k := f v
  unfold waste
  split <;> omega

theorem Task.bonus (f : d.four) (h : d.serve S) :
    (d.tight S).card + 5*d.slack S = S.card + d.b S := by
  have r := split_count h
  have z : (∑ v, d.credit S v) + (∑ v, d.waste S v) = 5*d.slack S := by
    rw [slack,← sum_add_distrib,mul_sum]
    exact sum_congr rfl fun v _ => debit f h v
  unfold b
  omega

omit [Fintype I] in
theorem Task.regular (f : d.four) (h : d.serve S) (v : I) :
    d.surplus S v ≤ d.credit S v + (if d.exceptional S v then 1 else 0) +
      (if v ∈ vertices (d.twins S) then 1 else 0) := by
  have z := balance h v
  have k := f v
  unfold credit waste exceptional
  split_ifs <;> simp_all only [not_and, Nat.not_lt] <;> try omega
  by_contra! bad
  have one : d.surplus S v = 1 := by omega
  have four : d.r v = 4 := by omega
  grind

theorem Task.fifth (f : d.four) (h : d.serve S) :
    d.slack S ≤ (d.witnesses S).card + 2*d.b S := by
  have z := sum_le_sum (s:=univ) (fun v _ => regular f h v)
  rw [sum_add_distrib,sum_add_distrib,sum_boole,sum_boole,Nat.cast_id,Nat.cast_id,
    filter_mem_eq_inter,univ_inter] at z
  have r : (vertices (d.twins S)).card ≤ (d.twins S).card * 2 :=
    card_biUnion_le_card_mul _ _ _ (fun x m =>
      (d.simple x (h.1 (mem_filter.mp m).1)).le)
  rw [num_witnesses,b]
  change d.slack S ≤ (∑ v, d.credit S v) + (d.sources S).card + (vertices (d.twins S)).card at z
  omega

end
end EpsNets3D.Transversals.Stars
