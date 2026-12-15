module

public import EpsNetsAnalysis.Transversals.Remaining.CutForms

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S : Graph I} {d : Stars.Task I}
  {C : Finset I} {u v w : I} {h : ℕ} {code : I → Fin h → Bool}

def low (d : Stars.Task I) (S : Graph I) :=
  univ.filter fun v => d.surplus S v = 0 ∧ d.r v = 1

def high (d : Stars.Task I) (S : Graph I) :=
  univ.filter fun v => d.surplus S v = 0 ∧ 2 ≤ d.r v

theorem low_row (s : d.serve S) (m : v ∈ low d S) : (incident S v).card = 1 := by
  obtain ⟨a,b⟩ := (mem_filter.mp m).2
  rw [Stars.Task.balance s,a,b]

theorem low_step (s : d.serve S) (m : v ∈ low d S) :
    ∃ u, u ∈ (network S).adj v ∧ incident S v = {{u,v}} := by
  obtain ⟨e,t⟩ := card_eq_one.mp (low_row s m)
  obtain ⟨a,b⟩ := inc.mp (show e ∈ incident S v by rw [t];simp)
  obtain ⟨u,n,rfl⟩ := (d.simple.mono s.1).other a b
  exact ⟨u,network_iff.mpr ⟨n,a⟩,by rw [pair_comm u v];exact t⟩

theorem paid (s : d.serve S) (z : d.surplus S v = 0) (m : u ∈ (network S).adj v)
    (n : v ∉ C) (p : u ∈ C) : v ∈ claimed d C (incident S) := by
  have r : {u,v} ∈ S := by rw [pair_comm];exact (network_iff.mp m).2
  refine claimed_iff.mpr ⟨n,u,p,inc.mpr ⟨r,by simp⟩,incident S v,Stars.Task.on_row s v,
    singleton_subset_iff.mpr (inc.mpr ⟨r,by simp⟩),?_⟩
  rw [Stars.Task.balance s,z,Nat.add_zero]

def weightAt (d : Stars.Task I) (S : Graph I) (v : I) :=
  (if v ∈ low d S then 2 else 0) + (if v ∈ high d S then 3 else 0)

def seen (d : Stars.Task I) (S : Graph I) (v : I) (C : Finset I) :=
  if v ∈ claimed d C (incident S) then 1 else 0

theorem site_value (inj : Function.Injective code) (s : d.serve S) (v : I) :
    Fintype.card (Masks h)*weightAt d S v ≤ 8*∑ m, seen d S v (team code m) := by
  unfold weightAt
  by_cases a : v ∈ low d S
  · obtain ⟨u,t,_⟩ := low_step s a
    obtain ⟨b,r⟩ := (mem_filter.mp a).2
    have no : v ∉ high d S := fun e => by have q := (mem_filter.mp e).2.2; omega
    rw [ite_eq_left a,ite_eq_right no,Nat.add_zero]
    have k := quarter inj (network_iff.mp t).1.symm
    have g : (∑ m, if v ∉ team code m ∧ u ∈ team code m then 1 else 0) ≤
        ∑ m, seen d S v (team code m) := by
      refine sum_le_sum fun m _ => ?_
      split
      next y => rw [seen,ite_eq_left (paid s b t y.1 y.2)]
      next => omega
    omega
  rw [ite_eq_right a,zero_add]
  by_cases b : v ∈ high d S
  · rw [ite_eq_left b]
    obtain ⟨z,p⟩ := (mem_filter.mp b).2
    have l : 1 < ((network S).adj v).card := by
      rw [row_count (d.simple.mono s.1), Stars.Task.balance s];omega
    obtain ⟨u,t,w,r,n⟩ := one_lt_card.mp l
    have k := three_eighths inj (network_iff.mp t).1.symm (network_iff.mp r).1.symm n
    have g : (∑ m, if v ∉ team code m ∧ (u ∈ team code m ∨ w ∈ team code m) then 1 else 0) ≤
        ∑ m, seen d S v (team code m) := by
      refine sum_le_sum fun m _ => ?_
      split
      next y =>
        have c := y.2.elim (paid s z t y.1) (paid s z r y.1)
        rw [seen,ite_eq_left c]
      next => omega
    omega
  rw [ite_eq_right b,Nat.mul_zero]
  exact Nat.zero_le _

end
end EpsNets3D.Transversals.Choice
