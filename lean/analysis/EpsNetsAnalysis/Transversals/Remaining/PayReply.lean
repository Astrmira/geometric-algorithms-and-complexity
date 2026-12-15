module

public import EpsNetsAnalysis.Transversals.Remaining.Marginal

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {D : I → I → ℝ} {d : Stars.Task I} {u : I} {C : Finset I}
  {S : Graph I} {A : I → Graph I}

def price (d : Stars.Task I) (C : Finset I) (A : I → Graph I) (u : I) (e : Finset I) :=
  5 - bonus d C A u (farEnd u e)

theorem price_balance (q : d.row u S) (C : Finset I) (A : I → Graph I) :
    HalfPrice.pay (price d C A u) S + points d C (change A u S) =
    5*S.card + points d C (change A u ∅) := by
  have h : points d C (change A u S) = points d C (change A u ∅) +
      ∑ e ∈ S, bonus d C A u (farEnd u e) := by
    unfold points
    rw [← image_score q,← sum_add_distrib]
    exact sum_congr rfl (fun v _ => marginal d C A u v S)
  have r : HalfPrice.pay (price d C A u) S + (∑ e ∈ S, bonus d C A u (farEnd u e)) =
      5*S.card := by
    unfold HalfPrice.pay price
    rw [← sum_add_distrib,sum_congr rfl (g:=fun _ => 5) (fun e _ =>
      Nat.sub_add_cancel ((bonus_le d C A u (farEnd u e)).trans (by decide))),
      sum_const,smul_eq_mul,mul_comm]
  omega

def Model.respond (f : Model D) (C : Finset I) : Oracle I :=
  fun A u => f.pick u (price (navigate f.loyal) C A u)

theorem Model.replies (f : Model D) (C : Finset I) :
    Reply (navigate f.loyal) C (f.respond C) := by
  intro A u
  obtain ⟨h,b⟩ := f.picked u (price (navigate f.loyal) C A u)
  refine ⟨h,fun S m => ?_⟩
  have p := b S m
  have a := price_balance m C A
  have c := price_balance h C A
  unfold respond
  omega

theorem Model.answers (f : Model D) : Answers (navigate f.loyal) f.respond :=
  fun _ _ => f.replies _

theorem Model.valid (f : Model D) :
    NetGraph.good D (solve f.loyal f.pinned (NetGraph.diagramGraph f.chart) f.respond) ∧
    ∀ G : NetGraph.Graph I, NetGraph.good D G →
    3*NetGraph.cost (solve f.loyal f.pinned (NetGraph.diagramGraph f.chart) f.respond) ≤ 5*NetGraph.cost G :=
  controlled _ f.pins f.answers f.thin.1 f.thin.2

end
end EpsNets3D.Transversals.Choice
