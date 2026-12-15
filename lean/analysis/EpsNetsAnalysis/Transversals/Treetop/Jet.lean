module

public import EpsNetsAnalysis.Transversals.Treetop.Row

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


/-- 叶心及其两个方向导数。 -/
structure Jet where
  x : ℝ
  y : ℝ
  z : ℝ
  v : ℝ
  w : ℝ

/-- 同一片叶上的索引及两个二阶位移。 -/
structure Mark where
  b : ℝ
  y : ℝ
  z : ℝ

def Jet.base (j : Jet) : R := ⟨j.x,j.y,j.z,j.x^2⟩
def Jet.tan (j : Jet) : R := ⟨1,j.v,j.w,2*j.x⟩
def Mark.off (a : Mark) : R := ⟨0,a.y,a.z,a.b^2⟩

structure Jet.Small (G : Gauge) (j : Jet) : Prop where
  x : G.Up j.x 1
  y : G.Up j.y 1
  z : G.Up j.z 1
  v : G.Up j.v 1
  w : G.Up j.w 1

structure Mark.Small (G : Gauge) (a : Mark) : Prop where
  b : G.Up a.b 1
  y : G.Up a.y 1
  z : G.Up a.z 1

def expand (G : Gauge) (j : Jet) (a : Mark) (r : R) :=
  (j.base.plus (j.tan.scale (G.δ*a.b))).plus (r.scale (G.δ^2))

structure Fit (G : Gauge) (j : Jet) (a : Mark) (r : R) : Prop where
  js : j.Small G
  ms : a.Small G
  close : ∃ w, R.Near G w a.off 40 ∧ r = expand G j a w

variable {G : Gauge} {a b e : Mark} {j : Jet} {p q r : R}

theorem Jet.Small.base (h : j.Small G) : R.Near G j.base j.base 2 :=
  ⟨(h.x.more (by decide : 1 ≤ 2)).ap,(h.y.more (by decide : 1 ≤ 2)).ap,
    (h.z.more (by decide : 1 ≤ 2)).ap,h.x.sq.ap⟩

theorem Jet.Small.tan (h : j.Small G) : R.Near G j.tan j.tan 2 :=
  ⟨(G.unit.more (by decide : 0 ≤ 2)).ap,(h.v.more (by decide : 1 ≤ 2)).ap,
    (h.w.more (by decide : 1 ≤ 2)).ap,(G.two.mul h.x).ap⟩

theorem exact_step (G : Gauge) : G.Ap G.δ 0 0 := G.small (abs_of_pos G.dp).le

theorem Fit.base (f : Fit G j a p) : R.Near G p j.base 48 := by
  obtain ⟨w,h,rfl⟩ := f.close
  have u := exact_step G
  have g := (f.js.base.plus (f.js.tan.scale (u.mul f.ms.b.ap))).plus (h.scale u.sq)
  exact (g.more (by decide : _ ≤ 48)).eq rfl (by
    apply R.ext <;> simp [R.scale,R.plus])

def slope (G : Gauge) (a b : Mark) (p q : R) :=
  (q.diff p).scale (G.δ * (b.b-a.b))⁻¹

def chord (a b : Mark) (p q : R) := (q.diff p).scale (b.b-a.b)⁻¹

theorem expand_slope (d : b.b ≠ a.b) (u v : R) :
    slope G a b (expand G j a u) (expand G j b v) =
      j.tan.plus ((chord a b u v).scale G.δ) := by
  have t := G.dp.ne'
  have m := sub_ne_zero.mpr d
  apply R.ext <;> simp only [slope,expand,chord,R.scale,R.diff,R.plus] <;> field_simp <;> ring

theorem Fit.slope_near (f : Fit G j a p) (g : Fit G j b q) (d : G.Low (b.b-a.b) 0) :
    R.Near G (slope G a b p q) j.tan 48 := by
  obtain ⟨u,hu,rfl⟩ := f.close
  obtain ⟨v,hv,rfl⟩ := g.close
  rw [expand_slope (sub_ne_zero.mp d.nz)]
  have w := f.js.tan.plus (((hv.diff hu).scale d.inv.ap).scale (exact_step G))
  exact (w.more (by decide : _ ≤ 48)).eq rfl (by
    apply R.ext <;> simp [R.plus,R.scale])

def residue (a b e : Mark) (p q r : R) :=
  (r.diff p).diff ((chord a b p q).scale (e.b-a.b))

theorem Fit.residue_near (f : Fit G j a p) (g : Fit G j b q) (s : Fit G j e r)
    (d : G.Low (b.b-a.b) 0) :
    ∃ v, R.Near G v (residue a b e a.off b.off e.off) 48 ∧
      (r.diff p).diff ((slope G a b p q).scale (G.δ*(e.b-a.b))) = v.scale (G.δ^2) := by
  obtain ⟨u,hu,rfl⟩ := f.close
  obtain ⟨v,hv,rfl⟩ := g.close
  obtain ⟨w,hw,rfl⟩ := s.close
  have h := (hw.diff hu).diff (((hv.diff hu).scale d.inv.ap).scale (s.ms.b.sub f.ms.b).ap)
  refine ⟨_,h.more (by decide),?_⟩
  rw [expand_slope (sub_ne_zero.mp d.nz)]
  apply R.ext <;> simp only [expand,chord,R.scale,R.diff,R.plus] <;> ring

end
end EpsNets3D.Transversals.Treetop
