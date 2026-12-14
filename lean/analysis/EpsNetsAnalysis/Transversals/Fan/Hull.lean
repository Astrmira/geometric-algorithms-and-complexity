module

public import EpsNetsAnalysis.Transversals.Fan.Front
public import EpsNetsAnalysis.Transversals.Service.Flat

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}

open PowerSlice CurveOrder Service Shallow
variable {n N m : ℕ} {P : I → Test m} {c : Design} {w u : ℝ} {F : Vander.Panel b}

open Vander
variable {o s : ℝ}


theorem flat (s : F.covers U S V Y) (a : A ⊆ U)
    (h : ∀ x ∈ A,F.valid (V x) (Y x))
    (g : ∀ x ∈ A,∀ y ∈ A,F.P.eval (V x)+F.Q.eval (Y y)<0) :
    Flat U V Y S A := by
  rw [rectangle]
  refine ⟨a,?_⟩
  rintro x m ⟨i,t,p⟩ ⟨j,d,q⟩ ⟨k,r,l⟩ ⟨z,v,e⟩
  have f : V x ∈ Set.Icc F.L F.R :=
    ⟨(h _ d).1.1.trans q,p.trans (h _ t).1.2⟩
  have u : Y x ∈ Set.Icc F.C F.D :=
    ⟨(h _ v).2.1.1.trans e,l.trans (h _ r).2.1.2⟩
  exact s _ m ⟨f,u,lt_of_le_of_lt (add_le_add (F.first.monotoneOn f (h _ t).1 p)
    (F.second.monotoneOn u (h _ r).2.1 l)) (g _ t _ r)⟩

structure Solid (F : Panel b) : Prop where
  hor : F.L ≤ F.R
  ver : F.C ≤ F.D
  right : F.P.eval F.R+F.Q.eval F.C < 0
  top : F.P.eval F.L+F.Q.eval F.D < 0

theorem Solid.turn (r : Solid F) : Solid F.turn :=
  ⟨r.ver,r.hor,by simpa only [Panel.turn,add_comm] using r.top,
    by simpa only [Panel.turn,add_comm] using r.right⟩

def far (F : Panel b) (x : ℝ) := F.L+fraction b*(F.R-F.L) ≤ x

end
end EpsNets3D.Transversals.Fan
