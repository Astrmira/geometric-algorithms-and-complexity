module

public import EpsNetsAnalysis.Transversals.Vander.Origin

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


def Tagged (F : Panel b) (o s : ℝ) (i j : ℕ) (v y : ℝ) :=
  Tail F o s v y ∧ Pair b (back F.P o) (front F.Q s) i j (o-v)


theorem recover_le (e : 0 < n) (t : 0 < slope i j) (q : 0 < y)
    (w : warp n i j y ≤ warp n i j x) : x ≤ y :=
  le_of_not_gt fun u => w.not_gt (warp_anti t e q u)

theorem central (e : Thick b n) (h : F.covers U S V Y)
    (u : Origin F o s) (g : ∀ p ∈ U,V p < o) (t : ∀ p ∈ A,Tagged F o s i j (V p) (Y p)) :
    Shell.Span U S A Y (axis n i j V o) n (cut (back F.P o) (front F.Q s) i j) s := by
  rintro p z ⟨x,r,l⟩ ⟨y,d,k⟩ a w
  obtain ⟨cx,fx⟩ := t x r
  obtain ⟨cy,fy⟩ := t y d
  have m := fx.first.slope_pos fx.second
  have pos := sub_pos.mpr (g p z)
  have l₁ := recover_le e.pos m pos l
  have l₂ := recover_le e.pos m cy.xpos k
  have vv : V p ∈ Set.Icc F.L F.R :=
    ⟨by linarith only [cy.hit.1.1,l₂],(g p z).le.trans u.in_x.2⟩
  have r₁ := between fx.best fy.best (log_le_log cx.xpos l₁) (log_le_log pos l₂)
  have b₀ : (back F.P o).eval (o-V p) ≤ (front F.Q s).eval (F.D-s) := by
    apply le_trans _ (not_lt.mp (fun v => cy.cap.not_gt ((u.test _ _).mp v)))
    exact u.first.rise.monotoneOn
      ⟨pos.le,l₂.trans cy.width⟩ ⟨cy.xpos.le,cy.width⟩ l₂
  obtain ⟨lo,c⟩ := safe e u.first u.second fx.first r₁ pos (l₂.trans cy.width)
    (sub_pos.mpr a) (cy.ypos.trans_le cy.height) b₀ w
  exact h _ z ⟨vv,⟨u.in_y.1.trans a.le,by linarith only [lo]⟩,(u.test _ _).mp c⟩

theorem Tagged.top (t : Tagged F o s i j v y) (e : Thick b n) (u : Origin F o s) :
    y-s ≤ Rim.mass n (cut (back F.P o) (front F.Q s) i j) (warp n i j (o-v)) :=
  ceiling e u.second t.2 t.1.xpos t.1.ypos t.1.height
    ((u.test v y).mpr t.1.hit.2.2).le

theorem Tagged.delay (t : Tagged F o s i j v y) (e : Thick b n) (u : Origin F o s) :
    warp n i j (o-F.L)+margin b n ≤ warp n i j (o-v) :=
  separated e i j t.2.first.1 t.2.second.1 t.2.second.2.1
    (t.1.xpos.trans_le t.1.width) t.1.xpos (t.1.time u)

end
end EpsNets3D.Transversals.Vander
