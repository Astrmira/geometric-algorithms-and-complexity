module

public import EpsNetsAnalysis.Transversals.Treetop.Error

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


/-- 前三列是仿射坐标，末列是球面提升高度。 -/
structure R where
  x : ℝ
  y : ℝ
  z : ℝ
  h : ℝ

namespace R

def plus (a b : R) : R := ⟨a.x+b.x,a.y+b.y,a.z+b.z,a.h+b.h⟩
def diff (a b : R) : R := ⟨a.x-b.x,a.y-b.y,a.z-b.z,a.h-b.h⟩
def scale (a : R) (s : ℝ) : R := ⟨s*a.x,s*a.y,s*a.z,s*a.h⟩
def pair (a b : R) : ℝ := a.h*b.h - (a.x*b.x+a.y*b.y+a.z*b.z)

theorem ext {a b : R} (p : a.x=b.x) (q : a.y=b.y) (r : a.z=b.z) (s : a.h=b.h) : a=b := by
  cases a;cases b;congr

theorem pair_plus (l a b : R) : l.pair (a.plus b) = l.pair a + l.pair b := by
  unfold pair plus
  dsimp only
  ring

theorem pair_diff (l a b : R) : l.pair (a.diff b) = l.pair a - l.pair b := by
  unfold pair diff
  dsimp only
  ring

theorem pair_scale (l a : R) (s : ℝ) : l.pair (a.scale s) = s * l.pair a := by
  unfold pair scale
  dsimp only
  ring

structure Near (G : Gauge) (a b : R) (e : ℕ) : Prop where
  x : G.Ap a.x b.x e
  y : G.Ap a.y b.y e
  z : G.Ap a.z b.z e
  h : G.Ap a.h b.h e

variable {G : Gauge} {a b u v : R} {e f : ℕ} {s t : ℝ}

theorem Near.more (p : Near G a b e) (l : e ≤ f) : Near G a b f :=
  ⟨p.x.more l,p.y.more l,p.z.more l,p.h.more l⟩

theorem Near.eq (p : Near G a b e) {a' b' : R} (ha : a=a') (hb : b=b') : Near G a' b' e :=
  ha ▸ hb ▸ p

theorem Near.plus (p : Near G a b e) (q : Near G u v f) :
    Near G (a.plus u) (b.plus v) (max e f+1) :=
  ⟨p.x.add q.x,p.y.add q.y,p.z.add q.z,p.h.add q.h⟩

theorem Near.diff (p : Near G a b e) (q : Near G u v f) :
    Near G (a.diff u) (b.diff v) (max e f+1) :=
  ⟨p.x.sub q.x,p.y.sub q.y,p.z.sub q.z,p.h.sub q.h⟩

theorem Near.scale (p : Near G a b e) (q : G.Ap s t f) :
    Near G (a.scale s) (b.scale t) (f+e+1) :=
  ⟨q.mul p.x,q.mul p.y,q.mul p.z,q.mul p.h⟩

theorem Near.pair (p : Near G a b e) (q : Near G u v f) :
    G.Ap (a.pair u) (b.pair v) (e+f+4) := by
  have w := (p.h.mul q.h).sub (((p.x.mul q.x).add (p.y.mul q.y)).add (p.z.mul q.z))
  exact w.more (by omega)

end R

end
end EpsNets3D.Transversals.Treetop
