module

public import EpsNetsAnalysis.Transversals.Dual.Circle

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {E F : Ell} {p q r : Pt} {a b c u v w t : ℝ}

def bow (E : Ell) (p q r : Pt) (t : ℝ) :=
  (peak E q).2-blend1 t (peak E p).2 (peak E r).2

def Ratio (E : Ell) := E.a ≤ 2*E.b ∧ E.b ≤ 2*E.a

theorem bow_bounds (n : Ratio E) (x : Safe E p) (y : Safe E q) (z : Safe E r)
    (l : 0 ≤ t) (m : t ≤ 1) (e : q.1 = blend1 t p.1 r.1) :
    bump t p.1 r.1 ≤ 4*E.a*bow E p q r t ∧ E.a*bow E p q r t ≤ 68*bump t p.1 r.1 := by
  have a := E.a_pos
  have b := E.b_pos
  have f : (coords E q).1 = blend1 t (coords E p).1 (coords E r).1 := by
    simp only [coords,e,blend1]
    ring
  obtain ⟨u,v⟩ := gap_circle f l m x.square z.square y.square
    x.high z.high y.high x.span z.span
  let d := (onArc E q).2-blend1 t (onArc E p).2 (onArc E r).2
  have g : bow E p q r t = E.b*d := by
    simp only [bow,peak,d,blend1];ring
  have w : bump t (coords E p).1 (coords E r).1 * E.a^2 = bump t p.1 r.1 := by
    simp only [coords,bump]; field_simp; ring
  have k : 0 ≤ d := by
    have f : 0 ≤ bump t (coords E p).1 (coords E r).1 :=
      mul_nonneg (mul_nonneg l (sub_nonneg.mpr m)) (sq_nonneg _)
    unfold d; linarith
  rw [g]
  have p1 := mul_nonneg a.le k
  unfold d at p1 ⊢
  constructor
  · linarith only [mul_le_mul_of_nonneg_right u (sq_nonneg E.a),w,mul_le_mul_of_nonneg_right n.1 p1]
  linarith only [mul_le_mul_of_nonneg_right v (sq_nonneg E.a),w,mul_le_mul_of_nonneg_right n.2 p1]

theorem peak_gap (ne : Ratio E) (nf : Ratio F) (d : 272*E.a ≤ F.a)
    (ep : Safe E p) (eq : Safe E q) (er : Safe E r)
    (fp : Safe F p) (fq : Safe F q) (fr : Safe F r)
    (l : p.1 < q.1) (m : q.1 < r.1)
    (x : (peak F p).2 < (peak E p).2) (y : (peak E q).2 < (peak F q).2)
    (z : (peak F r).2 < (peak E r).2) : False := by
  let t := (q.1-p.1)/(r.1-p.1)
  have s : 0 < r.1-p.1 := by linarith
  have j : 0 ≤ t := div_nonneg (by linarith) s.le
  have k : t ≤ 1 := (div_le_one s).mpr (by linarith)
  have e : q.1 = blend1 t p.1 r.1 := by unfold blend1 t;field_simp;ring
  have u := (bow_bounds ne ep eq er j k e).1
  have v := (bow_bounds nf fp fq fr j k e).2
  have a : 0 ≤ bow E p q r t := nonneg_of_mul_nonneg_right
    ((mul_nonneg (mul_nonneg j (sub_nonneg.mpr k)) (sq_nonneg _)).trans u) (by have := E.a_pos; positivity)
  have t1 : bow E p q r t < bow F p q r t := by
    unfold bow blend1
    linarith only [mul_le_mul_of_nonneg_left x.le (sub_nonneg.mpr k),mul_le_mul_of_nonneg_left z.le j,y]
  linarith only [u,v,mul_le_mul_of_nonneg_right d a,mul_lt_mul_of_pos_left t1 F.a_pos]

end
end EpsNets3D.Transversals.Dual
