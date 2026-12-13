module

public import EpsNetsAnalysis.Transversals.Dual.Bow

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {E F : Ell} {p q r : Pt} {a b c u v w t : ℝ}

def revP (p : Pt) : Pt := (-p.1,p.2)
def revE (E : Ell) : Ell := ⟨-E.cx,E.cy,E.a,E.b,E.a_pos,E.b_pos⟩

theorem rev_safe (h : Safe E p) : Safe (revE E) (revP p) := by
  constructor
  · change |(-p.1- -E.cx)/E.a| ≤ 7/8
    rw [show -p.1- -E.cx = -(p.1-E.cx) by ring,neg_div,abs_neg]
    exact h.span
  exact h.floor

theorem rev_sq (E : Ell) (p : Pt) :
    radialSq (revE E) (revP p) = radialSq E p := by
  simp only [radialSq,revP,revE]
  ring

def Beats (E F : Ell) (p : Pt) :=
  Safe E p ∧ Safe F p ∧ radialSq E p < 1 ∧ 1 < radialSq F p

theorem Beats.rev (h : Beats E F p) : Beats (revE E) (revE F) (revP p) :=
  ⟨rev_safe h.1,rev_safe h.2.1,by rw [rev_sq];exact h.2.2.1,by rw [rev_sq];exact h.2.2.2⟩

theorem Beats.above (h : Beats E F p) : (peak F p).2 < (peak E p).2 :=
  (h.2.1.outside h.2.2.2).1.trans (h.1.inside h.2.2.1)

variable {s z : Pt}
theorem arc_no_five (near : F.cy-E.cy ≤ E.b/8) (o : E.cx ≤ p.1)
    (a : p.1 < q.1) (b : q.1 < r.1) (c : r.1 < s.1) (d : s.1 < z.1)
    (p0 : Beats E F p) (p1 : Beats F E q) (p2 : Beats E F r)
    (p3 : Beats F E s) (p4 : Beats E F z) : False := by
  have pos (x : Pt) (v : E.cx ≤ x.1) (h : Beats E F x) : ArcSign E F 1 x (0 < ·) :=
    ⟨h.1,v,by rw [one_mul];exact h.1.pos h.2.1 h.2.2.1 h.2.2.2⟩
  have neg (x : Pt) (v : E.cx ≤ x.1) (h : Beats F E x) : ArcSign E F 1 x (· < 0) :=
    ⟨h.2.1,v,by rw [one_mul];exact h.2.1.neg near h.2.2.1 h.2.2.2⟩
  exact test_five a b c d (pos _ o p0) (neg _ (by linarith) p1) (pos _ (by linarith) p2)
    (neg _ (by linarith) p3) (pos _ (by linarith) p4)

theorem tag_no_five (near : F.cy-E.cy ≤ E.b/8)
    (o : decide (E.cx ≤ p.1) = decide (E.cx ≤ z.1))
    (a : p.1 < q.1) (b : q.1 < r.1) (c : r.1 < s.1) (d : s.1 < z.1)
    (p0 : Beats E F p) (p1 : Beats F E q) (p2 : Beats E F r)
    (p3 : Beats F E s) (p4 : Beats E F z) : False := by
  by_cases h : E.cx ≤ p.1
  · exact arc_no_five near h a b c d p0 p1 p2 p3 p4
  have t : z.1 < E.cx := lt_of_not_ge (by intro w;simp [h,w] at o)
  exact arc_no_five (E:=revE E) (F:=revE F) (p:=revP z) (q:=revP s) (r:=revP r)
    (s:=revP q) (z:=revP p) near (neg_le_neg t.le) (neg_lt_neg d) (neg_lt_neg c)
    (neg_lt_neg b) (neg_lt_neg a) p4.rev p3.rev p2.rev p1.rev p0.rev

def slope (p : Pt) := p.2-16*p.1

theorem upper_lip (n : Ratio E) (x : Safe E p) (y : Safe E q) (l : p.1 < q.1) :
    (peak E q).2-(peak E p).2 ≤ 8*(q.1-p.1) := by
  have a := E.a_pos
  have h := arc_lip y.span x.span y.square x.square y.high x.high
  have w := (le_abs_self _).trans h
  have k : (coords E q).1 - (coords E p).1 = (q.1-p.1)/E.a := by
    simp only [coords]; ring
  rw [k,abs_of_pos (div_pos (sub_pos.mpr l) a)] at w
  have v := mul_le_mul_of_nonneg_left w E.b_pos.le
  have z := mul_le_mul_of_nonneg_right n.2 (div_pos (sub_pos.mpr l) a).le
  have e := mul_div_cancel₀ (q.1-p.1) a.ne'
  simp only [peak]
  linarith only [v,z,e]

theorem below (n : Ratio E) (x : Safe E p) (y : Safe E q) (l : p.1 < q.1)
    (s : slope p < slope q) (u : radialSq E q < 1) (v : 1 < radialSq E p) : False := by
  unfold slope at s
  linarith only [(x.outside v).1,y.inside u,upper_lip n x y l,l,s]

end
end EpsNets3D.Transversals.Dual
