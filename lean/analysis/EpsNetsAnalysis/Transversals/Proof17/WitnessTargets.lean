module

public import EpsNetsAnalysis.Transversals.Proof17.PayloadMeasure

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}
variable {w : Weights} {d : Bool}
variable {I J : Type} {R : I → J → Prop} {kind : I → Label ⊕ Bool}

abbrev Kind := Label ⊕ Bool

def needed : Kind → Payload → Bool → Prop
  | .inl i,u,_ => ¬has u i
  | .inr b,_,d => b = d

/-- 只要求每条边存在一个见证目标。覆盖同一侧的目标没有额外限制。 -/
def Witnesses (R : I → J → Prop) (kind : I → Kind) (f : Choice) :=
  ∀ e, ∃ j d, Possible (bucket e (f e)) d ∧ ∀ i, R i j → needed (kind i) (bucket e (f e)) d

def selected (R : I → J → Prop) (kind : I → Kind) (w : Weights) (g : Payload → J) :=
  ∀ u, prob w u ≠ 0 → ∃ d, Possible u d ∧ ∀ i, R i (g u) → needed (kind i) u d

theorem choose_targets (a : Compatible f w) (h : Witnesses R kind f) :
    ∃ g, selected R kind w g := by
  have t : ∀ u, ∃ j, prob w u ≠ 0 → ∃ d, Possible u d ∧ ∀ i, R i j → needed (kind i) u d := by
    intro u
    by_cases k : prob w u = 0
    · obtain ⟨j,_⟩ := h 0
      exact ⟨j,fun z => (z k).elim⟩
    obtain ⟨e,rfl⟩ := live_mass a k
    obtain ⟨j,p⟩ := h e
    exact ⟨j,fun _ => p⟩
  choose g r using t
  exact ⟨g,r⟩

theorem misses (a : Balanced w) (g : Payload → J) (b : selected R kind w g) (i : I) :
    3/14 ≤ ∑ u ∈ univ.filter (fun u => ¬R i (g u)), prob w u := by
  rw [sum_filter]
  cases z : kind i with
  | inl l =>
    rw [←marginal a l,sum_filter]
    refine sum_le_sum fun u _ => ?_
    have v := nonneg w u
    by_cases c : prob w u = 0
    · simp [c]
    obtain ⟨d,_,r⟩ := b u c
    have t : R i (g u) → ¬has u l := by simpa [z,needed] using r i
    split_ifs <;> first | exact v | exact le_rfl | tauto
  | inr s =>
    refine (side_mass a (!s)).trans ?_
    rw [sum_filter]
    refine sum_le_sum fun u _ => ?_
    have v := nonneg w u
    by_cases c : prob w u = 0
    · simp [c]
    obtain ⟨d,h,r⟩ := b u c
    have t : R i (g u) → s = d := by simpa [z,needed] using r i
    have o : fixed u = some (!s) → ¬R i (g u) := by
      intro k y
      have m := (t y).trans (side_of_fixed h k)
      cases s <;> simp at m
    split_ifs <;> first | exact v | exact le_rfl | tauto

end
end EpsNets3D.Transversals.Records.Assign
