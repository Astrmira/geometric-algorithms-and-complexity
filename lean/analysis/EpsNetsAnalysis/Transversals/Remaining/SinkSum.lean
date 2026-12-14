module

public import EpsNetsAnalysis.Transversals.Remaining.SinkValues

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {C : Finset I} {A B : I → Graph I} {d : Stars.Task I}

def points (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  ∑ v, value (count d C A v)

def hits (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  ∑ v, alive (count d C A v)

def NoGain (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  ∀ u ∈ C, ∀ S, d.row u S →
    points d C (change A u S) + 5*(A u).card ≤ points d C A + 5*S.card

theorem NoGain.row (h : NoGain d C A) (b : Valid d C B) (u : I) (m : u ∈ C) :
    (∑ v, extra (count d C A v) * mark d C u v (B u)) + 5*(A u).card ≤
    (∑ v, loss (count d C A v) * mark d C u v (A u)) + 5*(B u).card := by
  have w := sum_le_sum (s:=univ) (fun v _ => count_step d m v A (B u))
  rw [sum_add_distrib,sum_add_distrib] at w
  have p := h u m _ (b u m)
  unfold points at p
  omega

theorem NoGain.compare (h : NoGain d C A) (b : Valid d C B) :
    3*hits d C B + 5*fee C A ≤ 5*hits d C A + 5*fee C B := by
  have r := sum_le_sum (s:=C) (fun u m => h.row b u m)
  rw [sum_add_distrib,sum_add_distrib,sum_comm,
    sum_comm (s:=C) (t:=univ),← mul_sum,← mul_sum] at r
  simp_rw [← mul_sum] at r
  have q := sum_le_sum (s:=univ) (fun v _ => three_fifths (count d C A v) (count d C B v))
  rw [sum_add_distrib,sum_add_distrib,← mul_sum,← mul_sum] at q
  unfold hits fee
  unfold count at q ⊢
  unfold count at r
  omega

def claimed (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :=
  univ.filter fun v => 0 < count d C A v

theorem hits_card (d : Stars.Task I) (C : Finset I) (A : I → Graph I) :
    hits d C A = (claimed d C A).card := by simp [hits,claimed,alive]

theorem claimed_iff {v : I} :
    v ∈ claimed d C A ↔ v ∉ C ∧ ∃ u ∈ C, {u,v} ∈ A u ∧ asks d v u := by
  rw [claimed,mem_filter]
  constructor
  · rintro ⟨_,p⟩
    by_contra! bad
    have z : count d C A v = 0 := by
      apply sum_eq_zero
      intro u m
      unfold mark
      split
      next h => exact (bad h.1 u m h.2.1 h.2.2).elim
      next => rfl
    omega
  rintro ⟨t,u,m,r,a⟩
  have y := count_lower d m v A
  rw [mark,ite_eq_left (show v ∉ C ∧ {u,v} ∈ A u ∧ asks d v u from ⟨t,r,a⟩)] at y
  exact ⟨mem_univ _,y⟩

end
end EpsNets3D.Transversals.Choice
