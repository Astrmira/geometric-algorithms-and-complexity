module

public import EpsNetsAnalysis.Transversals.Fusion16.Auction

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}


variable [Fintype X] [Fintype U] [Fintype V] {E : Join X U V} {P : V → Space d}
  {R S : X → X → Prop} {w : X → ℝ}

theorem Copy.single_upper [DecidableEq V] (h : Copy E P R S) (p : Function.Injective P)
    (b : Feasible R w) (v : U) :
    lp (fromSite P (fresh E v)) ≤ (∑ i,w i) + lp (fromSite (P ∘ fresh E) v) := by
  obtain ⟨z,g,c⟩ := (shifted (p.comp (fresh_inj E)) v).solvable.optimal
  let A := allocate (coreTarget E v) w
  let B := allocate (newTarget E v) z
  have a : ∀ i,0 ≤ A i := payment b.lo _
  have e : ∀ i,0 ≤ B i := payment g.lo _
  let T := fromSite P (fresh E v)
  have l : Lim T (fun i => A i+B i) := by
    intro y
    rcases cases_target E v y with ⟨i,rfl⟩|⟨j,rfl⟩
    · refine le_trans ?_ (load_mono (w:=A) (fun x => le_add_of_nonneg_right (e x)))
      unfold A
      rw [balance]
      exact (b.hit i).trans (load_push b.lo fun x r => progresses.mpr (h.positive v x i r))
    refine le_trans ?_ (load_mono (w:=B) (fun x => le_add_of_nonneg_left (a x)))
    unfold B
    rw [balance]
    exact (g.hit j).trans (load_push g.lo fun x r => progresses.mpr (progresses.mp r))
  refine (total_le (fun i => add_nonneg (a i) (e i)) l).trans_eq ?_
  unfold A B
  rw [sum_add_distrib,allocated,allocated,c]
  rfl

variable [LinearOrder V]

theorem Copy.global_upper (h : Copy E P R S) (p : Function.Injective P)
    (b : Feasible R w) (c : ∀ i,lp (fromSite P (old E i)) ≤ H)
    (l : ∀ v,lp (fromSite (P ∘ fresh E) v) ≤ a)
    (s : Fintype.card X * H ≤ (Fintype.card U:ℝ)) (u : Bool) :
    lp (graph P u) ≤ Fintype.card U * ((∑ i,w i) + a + 1) := by
  refine (global_lp p u).trans ?_
  rw [←Equiv.sum_comp E (fun v => lp (fromSite P v)),Fintype.sum_sum_type]
  have t := sum_le_sum (s:=univ) fun i _ => c i
  have g := sum_le_sum (s:=univ) fun v _ => (h.single_upper p b v).trans
    (add_le_add le_rfl (l v))
  rw [sum_const,card_univ,nsmul_eq_mul] at t g
  exact (add_le_add (t.trans s) g).trans_eq (by ring)

end
end EpsNets3D.Transversals.Fusion16
