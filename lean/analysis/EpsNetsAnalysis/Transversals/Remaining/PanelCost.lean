module

public import EpsNetsAnalysis.Transversals.Remaining.SinkBound

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {P : I → Graph I → Graph I} {F : Finset I → Oracle I} {D : I → I → ℝ}
  {G Z : NetGraph.Graph I}

theorem small_forced (a : Loyal D) (n : Fintype.card I < 3) :
    NetGraph.good D (NetGraph.forced D) := by
  intro v
  refine ⟨(NetGraph.forced D).free v,fun t nt => ⟨t,NetGraph.forced_iff.mpr
    (.inl ⟨nt.symm,?_⟩),a _ _ nt⟩⟩
  intro k b
  have q : k=v := by
    by_contra e
    have u := card_le_univ ({k,v,t} : Finset I)
    rw [card_insert_of_notMem (by simp [e,b]),card_insert_of_notMem (by simp [nt.symm]),
      card_singleton] at u
    omega
  rw [q]

def solve (a : Loyal D) (P : I → Graph I → Graph I) (Z : NetGraph.Graph I) (F : Finset I → Oracle I) :=
  if Fintype.card I < 3 then NetGraph.forced D else
    cheaper Z (install D (outcome (navigate a) P F))

theorem controlled (a : Loyal D) (p : Pins (navigate a) P) (f : Answers (navigate a) F)
    (z : NetGraph.good D Z) (cap : NetGraph.cost Z ≤ 3*Fintype.card I) :
    NetGraph.good D (solve a P Z F) ∧ ∀ G : NetGraph.Graph I, NetGraph.good D G →
      3*NetGraph.cost (solve a P Z F) ≤ 5*NetGraph.cost G := by
  unfold solve
  split
  next n =>
    refine ⟨small_forced a n,fun G g => ?_⟩
    have u := (residual a g).2
    omega
  next n =>
    refine ⟨cheaper_works z (installation (f.result p).1).1,fun G g => ?_⟩
    have r := answer_cost a p f (Nat.le_of_not_gt n) g
    rw [cheaper_cost]
    omega

end
end EpsNets3D.Transversals.Choice
