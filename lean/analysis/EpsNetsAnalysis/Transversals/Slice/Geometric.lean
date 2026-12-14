module

public import EpsNetsAnalysis.Transversals.Slice.Upper
public import EpsNetsAnalysis.Transversals.Slice.Models

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Precision Shallow Real
variable {I J α ρ : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b : ℕ} {t : ℝ} {R : ρ → α → Prop} {f g : I → ℝ} {P : Finset α}


theorem oval_data (h : 1 ≤ b) (T : 1 ≤ t) {P : Finset (ℝ × ℝ)} (n : P.Nonempty)
    (w : ∀ x ∈ P,ShortPair b x) : Cheap Oval.test b P t := by
  let f := fun i : P => i.val.1
  let g := fun i : P => i.val.2
  have m (i : P) : ShortPair b (f i,g i) := w i.val i.property
  refine upper h T oval_lift n (f:=f) (g:=g) (fun O => ?_)
    (site_codes h _ m (fun _ _ e => Subtype.ext e))
  exact ⟨ellipse O,data h _ m,fun i => (ellipse_hit O (f i) (g i)).symm⟩

theorem oval_tests (h : 1 ≤ b) (T : 1 ≤ t) {P : Finset (ℝ × ℝ)} (n : P.Nonempty) :
    Cheap (Fit Oval.test (ovalBits b)) b P t := by
  refine upper h T (pullback oval_lift Subtype.val) n
    (f:=fun i => i.val.1) (g:=fun i => i.val.2) (fun O => ?_) (oval_code ..)
  exact ⟨ellipse O.val,oval_query h O.val O.property,fun _ => (ellipse_hit ..).symm⟩

theorem projected {p q : ℝ × ℝ × ℝ} (v : BinaryGrid.cylinder p) (w : BinaryGrid.cylinder q)
    (e : (p.1,p.2.1)=(q.1,q.2.1)) : p=q := by
  obtain ⟨a,r⟩ := Prod.mk.inj e
  unfold BinaryGrid.cylinder at v w
  rw [r] at v
  exact Prod.ext a (Prod.ext r (by linarith))

theorem ball_data (h : 1 ≤ b) (T : 1 ≤ t) {P : Finset (ℝ × ℝ × ℝ)} (n : P.Nonempty)
    (w : ∀ x ∈ P,onParabola b x) : Cheap ContinuousBall3.contains b P t := by
  let f := fun i : P => i.val.1
  let g := fun i : P => i.val.2.1
  have m (i : P) : ShortPair b (f i,g i) :=
    ⟨(w i.val i.property).2.1,(w i.val i.property).2.2.1⟩
  have p (i : P) := (w i.val i.property).1
  refine upper h T Shallow.balls n (f:=f) (g:=g) (fun B => ?_)
    (site_codes h _ m (fun i j e => Subtype.ext (projected (p i) (p j) e)))
  exact ⟨ball B,data h _ m,fun i => ball_iff B (p i)⟩

theorem ball_tests (h : 1 ≤ b) (T : 1 ≤ t) {P : Finset (ℝ × ℝ × ℝ)} (n : P.Nonempty)
    (w : ∀ x ∈ P,BinaryGrid.cylinder x) :
    Cheap (Fit ContinuousBall3.contains (ballBits b)) b P t := by
  refine upper h T (pullback Shallow.balls Subtype.val) n
    (f:=fun i => i.val.1) (g:=fun i => i.val.2.1) (fun B => ?_) (ball_code ..)
  exact ⟨ball B.val,ball_query h B.val B.property,fun i => ball_iff B.val (w _ i.property)⟩


end
end EpsNets3D.Transversals.Slice
