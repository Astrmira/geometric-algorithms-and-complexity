module

public import EpsNetsAnalysis.Transversals.Copies.Projected

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}


def Pairs (S : Finset (Fin n × I)) :=
  ∃ l m : Fin n,∃ i j p q : I,(l,i) ∈ S ∧ (l,j) ∈ S ∧ (m,p) ∈ S ∧ (m,q) ∈ S ∧
    i ≠ j ∧ p ≠ q ∧ (l,i) ≠ (m,p) ∧ (l,i) ≠ (m,q)

theorem triangle (a : 2 < (band S l).card) : Pairs S := by
  obtain ⟨i,j,p,u,v,w,h,g,r⟩ := two_lt_card_iff.mp a
  exact ⟨l,l,i,j,j,p,in_band.mp u,in_band.mp v,in_band.mp v,in_band.mp w,h,r,
    fun e => h (congrArg Prod.snd e),fun e => g (congrArg Prod.snd e)⟩

theorem choose_pairs {x : V} (h : Winners G x S) (e : 4 ≤ S.card) : Pairs S := by
  obtain ⟨l,p,w|⟨m,d,t,f⟩⟩ := h.analyze (card_pos.mp (by omega))
  · have u := congrArg Finset.card w
    rw [slice_size] at u
    exact triangle (l:=l) (by omega)
  by_cases a : 2 < (band S l).card
  · exact triangle a
  by_cases b : 2 < (band S m).card
  · exact triangle b
  obtain ⟨i,j,g,k,r⟩ := one_lt_card_iff.mp (show 1 < (band S l).card by omega)
  obtain ⟨u,v,z,y,q⟩ := one_lt_card_iff.mp (show 1 < (band S m).card by omega)
  exact ⟨l,m,i,j,u,v,in_band.mp g,in_band.mp k,in_band.mp z,in_band.mp y,r,q,
    fun e => d (congrArg Prod.fst e),fun e => d (congrArg Prod.fst e)⟩

end
end EpsNets3D.Transversals.NoSimplex
