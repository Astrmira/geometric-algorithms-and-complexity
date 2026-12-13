module

public import EpsNetsAnalysis.Transversals.Omit.Plane
public import EpsNetsAnalysis.DigitPaths

@[expose] public section

namespace EpsNets3D.Transversals.Omit
noncomputable section
open scoped Classical
open Finset


open Grid Shallow Real
variable {α ρ : Type} {R : ρ → α → Prop} {N k m r : ℕ}

open DigitPaths GridCorners

def Carries (R : ρ → α → Prop) : Prop :=
  ∀ m d : ℕ, 2 ≤ m → ∃ f : ℕ → α, Function.Injective f ∧
    ∀ a b, a ≤ b → b < m^d → ∃ B, ∀ i < m^d, R B (f i) ↔ i ∈ path m d a b

theorem expand {τ : Type} {S : τ → α → Prop} (h : Carries R)
    (e : ∀ B, ∃ Q, ∀ x, R B x ↔ S Q x) : Carries S := by
  intro m d v
  obtain ⟨f,g,t⟩ := h m d v
  refine ⟨f,g,fun a b p q => ?_⟩
  obtain ⟨B,w⟩ := t a b p q
  obtain ⟨Q,z⟩ := e B
  exact ⟨Q,fun _ u => (z _).symm.trans (w _ u)⟩

theorem touch_paths : Carries touches := by
  intro m d h
  obtain ⟨X,Y,g,p,q,t⟩ := realize_power m d h plane plane_test
  refine ⟨fun i => (X i,1+Y i),fun _ _ e => g (congrArg Prod.fst e),fun a b l v => ?_⟩
  exact ⟨ellipse (X a) (Y b) (p a) (q b v).1,fun i u =>
    (plane_iff _ _ _ _ (p a) (q b v).1).trans (t a b l v i u)⟩

theorem ellipse_paths : Carries (ContinuousAxisEllipse2.contains (F := ℝ)) :=
  expand touch_paths (fun B => ⟨B.val,fun _ => Iff.rfl⟩)

theorem unit_paths : Carries commonUnits := by
  intro m d h
  obtain ⟨f,g,_,t⟩ := realize_paths m d h
  exact ⟨f,g,t⟩

theorem ball_paths : Carries (ContinuousBall3.contains (F := ℝ)) :=
  expand unit_paths (fun B => ⟨B.val,fun _ => Iff.rfl⟩)

theorem unit_lift : Lifted commonUnits 4 := by
  apply sublift balls (fun B : {B : ContinuousBall3 ℝ // B.rSq = 1 ∧ B.contains (0,0,0)} => B.val)

end
end EpsNets3D.Transversals.Omit
