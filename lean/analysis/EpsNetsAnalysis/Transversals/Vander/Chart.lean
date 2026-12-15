module

public import EpsNetsAnalysis.Transversals.Vander.Span

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open PowerSlice CurveOrder
variable {I J : Type} {U S A : Finset I} {p q : I} {V Y : I → ℝ}
  {l r c o : ℝ} {D : ℕ}

variable {F : Panel b}


theorem chart (e : Thick b n) (h : F.covers U S V Y) (u : Origin F o s)
    (g : ∀ p ∈ U,V p < o) (a : A ⊆ U) (w : A.Nonempty)
    (t : ∀ p ∈ A,Tagged F o s i j (V p) (Y p)) :
    Charted U S A V Y (axis n i j V o) (margin b n) n := by
  obtain ⟨p,d⟩ := w
  have m := (t _ d).2.first.slope_pos (t _ d).2.second
  have l := (t _ d).1.xpos.trans_le (t _ d).1.width
  refine ⟨F.turn.branch e.pad,F.branch e.pad,warp n i j (o-F.L),s,
    cut (back F.P o) (front F.Q s) i j,?_,Panel.below e.pad h u.in_y.1,central e h u g t,?_⟩
  · intro p d v
    have x : F.L ≤ V p := by
      by_contra! w
      exact v.not_ge (warp_anti m e.pos l (by linarith only [w] : o-F.L < o-V p)).le
    exact ⟨fun z => h _ d (F.turns.mp z),fun _ v y => ⟨x,y.trans v.2⟩⟩
  intro p z
  have r := t p z
  exact ⟨a z,r.delay e u,F.turns.mpr r.1.hit,r.1.hit,r.1.above,r.top e u⟩

end
end EpsNets3D.Transversals.Vander
