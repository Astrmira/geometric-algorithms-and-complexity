module

public import EpsNetsAnalysis.Transversals.Treetop.Jet
public import EpsNetsAnalysis.Transversals.Treetop.Minor

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


/-- 叶心处的两条切线及其割线，连同横向极值与定量非退化条件。 -/
structure Plane (G : Gauge) (i j : Jet) (l : R) : Prop where
  unit : l.h=1
  left : l.pair i.tan=0
  right : l.pair j.tan=0
  cross : l.pair (j.base.diff i.base)=0
  sep : G.Low (R.det i.tan j.tan (j.base.diff i.base)) 16

def panel (G : Gauge) (a b : Mark) (p q u v : R) : R :=
  R.test (slope G a b p q) (slope G a b u v) (u.diff p)

structure Rig (G : Gauge) (l o : R) : Prop where
  pos : 0 < o.h
  holds : ∀ {z w : R}, R.Near G z w 49 → G.lo 16 ≤ l.pair w → 0 < o.pair z

variable {G : Gauge} {a b e : Mark} {i j k : Jet} {p q u v l z : R}

theorem Plane.lift (t : Plane G i j l) (hd : 1000 ≤ G.depth)
    (f : Fit G i a p) (g : Fit G i b q) (r : Fit G j a u) (s : Fit G j b v)
    (d : G.Low (b.b-a.b) 0) :
    Rig G l (panel G a b p q u v) := by
  have h := R.near_test ((f.slope_near g d).more (by decide : 48 ≤ 49))
    ((r.slope_near s d).more (by decide : 48 ≤ 49)) (r.base.diff f.base)
  have e := t.sep.mul t.sep
  have hx : G.lo (16+16) ≤ (R.test i.tan j.tan (j.base.diff i.base)).h := by
    rw [R.test_h]
    exact (show G.lo (16+16) ≤ _ from (by
      change G.lo (16+16) ≤ |R.det _ _ _ * R.det _ _ _| at e
      rwa [← pow_two,abs_of_nonneg (sq_nonneg _)] at e))
  refine ⟨(G.lp _).trans_le (h.h.pos hx (by omega)),?_⟩
  intro z w hw hz
  have e₂ : G.lo (16+16+16) ≤ (R.test i.tan j.tan (j.base.diff i.base)).pair w := by
    rw [R.at_limit t.unit t.left t.right t.cross,G.la (16+16)]
    rw [R.test_h] at hx
    exact mul_le_mul hx hz (G.lp _).le (sq_nonneg _)
  exact (G.lp _).trans_le ((h.pair hw).pos e₂ (by omega))

def Aligned (G : Gauge) (a b : Mark) (p q l : R) := l.pair (slope G a b p q)=0

theorem contacts (G : Gauge) (a b : Mark) (p q u v : R) :
    let L := panel G a b p q u v
    Aligned G a b p q L ∧ Aligned G a b u v L ∧ L.pair u = L.pair p := by
  obtain ⟨a₁,a₂,a₃⟩ := R.kills (slope G a b p q) (slope G a b u v) (u.diff p)
  rw [R.pair_diff] at a₃
  exact ⟨a₁,a₂,sub_eq_zero.mp a₃⟩

theorem Aligned.eq (w : Aligned G a b p q l) (d : G.Low (b.b-a.b) 0) : l.pair q=l.pair p := by
  rw [Aligned,slope,R.pair_scale,R.pair_diff] at w
  exact sub_eq_zero.mp ((mul_eq_zero.mp w).resolve_left
    (inv_ne_zero (mul_ne_zero G.dp.ne' d.nz)))

theorem Rig.other (h : Rig G l u) (f : Fit G i a p) (r : Fit G k e z)
    (e₀ : G.lo 16 ≤ l.pair (k.base.diff i.base)) : u.pair p < u.pair z := by
  have q := h.holds (r.base.diff f.base) e₀
  rwa [R.pair_diff,sub_pos] at q

theorem Rig.same (h : Rig G l u) (f : Fit G i a p) (g : Fit G i b q) (r : Fit G i e z)
    (d : G.Low (b.b-a.b) 0) (wa : Aligned G a b p q u)
    (e₀ : G.lo 16 ≤ l.pair (residue a b e a.off b.off e.off)) : u.pair p < u.pair z := by
  obtain ⟨v,hv,he⟩ := f.residue_near g r d
  have e₁ := congrArg (R.pair u) he
  unfold Aligned at wa
  rw [R.pair_diff,R.pair_diff,R.pair_scale,wa,mul_zero,sub_zero,R.pair_scale] at e₁
  exact sub_pos.mp (e₁.symm ▸ mul_pos (pow_pos G.dp 2) (h.holds (hv.more (by decide)) e₀))

end
end EpsNets3D.Transversals.Treetop
