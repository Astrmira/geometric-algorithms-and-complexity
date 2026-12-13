module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Tilt
public import EpsNetsAnalysis.Transversals.Hyperbolic.GuardCost

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {R : I → J → Prop} {U : I → Space (d+1)} {p : J → Space (d+1)}

variable {Y : J → Space d} {X : I → Space d} {B : I → ℝ}

variable [Fintype I] [Fintype J]

theorem embedding (t : Function.Injective Y) (z : ∀ i,0 < B i) (X : I → Space d) :
    ∃ f : Candidate I ⊕ J → ℝ × Space (d+1),
      Induced (addGuard (rowspace X B Y)) serves f ∧
      (Fintype.card (Candidate I ⊕ J) = Fintype.card I+Fintype.card J+1) ∧
      (Solvable (rowspace X B Y) →
        opt (rowspace X B Y) ≤ opt (compare (source _) f) ∧
        opt (compare (source _) f) ≤ opt (rowspace X B Y)+1 ∧
        lp (compare (source _) f) ≤ lp (rowspace X B Y)+1) := by
  obtain ⟨U,h⟩ := prepare (X:=X) t z
  obtain ⟨Q,e⟩ := h.complete
  obtain ⟨f,g⟩ := e.geometry
  exact ⟨f,g,by simp [Candidate];omega,fun s => guard_cost s g⟩

end
end EpsNets3D.Transversals.Hyp
