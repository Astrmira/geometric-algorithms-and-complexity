module

public import EpsNetsAnalysis.TwoB.ArcSecant

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {E F : Ell} {p q : Pt}

def onArc (E : Ell) (p : Pt) : Pt :=
  ((coords E p).1,Real.sqrt (1-((coords E p).1)^2))

def peak (E : Ell) (p : Pt) : Pt := (p.1,E.cy+E.b*(onArc E p).2)

def test (E F : Ell) (p : Pt) := radialSq F (peak E p)-1

structure Safe (E : Ell) (p : Pt) : Prop where
  span : |(coords E p).1| ≤ 7/8
  floor : -(1/8) ≤ (coords E p).2

theorem Safe.slack (h : Safe E p) : (1:ℝ)/16 < 1-((coords E p).1)^2 := by
  have a := pow_le_pow_left₀ (abs_nonneg _) h.span 2
  rw [sq_abs] at a
  linarith

theorem Safe.square (h : Safe E p) :
    (onArc E p).2^2 = 1-((coords E p).1)^2 :=
  Real.sq_sqrt (le_trans (by norm_num) h.slack.le)

theorem Safe.high (h : Safe E p) : 1/4 < (onArc E p).2 := by
  have p0 : 0 ≤ (onArc E p).2 := Real.sqrt_nonneg _
  nlinarith only [p0,h.square,h.slack]

theorem Safe.arc (h : Safe E p) (m : E.cx ≤ p.1) : Arc (onArc E p) := by
  refine ⟨div_nonneg (sub_nonneg.mpr m) E.a_pos.le,lt_trans (by norm_num) h.high,?_⟩
  unfold pairSq
  rw [h.square]
  change ((coords E p).1)^2 + _ = _
  ring

theorem Safe.inside (h : Safe E p) (u : radialSq E p < 1) : p.2 < (peak E p).2 := by
  rw [← coords_sq] at u
  unfold pairSq at u
  have l : (coords E p).2 < (onArc E p).2 := by
    nlinarith only [u,h.high,h.square]
  have k := (div_lt_iff₀ E.b_pos).mp l
  simp only [peak]
  linarith only [k]

theorem Safe.outside (h : Safe E p) (u : 1 < radialSq E p) :
    (peak E p).2 < p.2 ∧ E.cy < p.2 := by
  rw [← coords_sq] at u
  unfold pairSq at u
  have l : (onArc E p).2 < (coords E p).2 := by
    nlinarith only [u,h.high,h.square,h.floor]
  have k := (lt_div_iff₀ E.b_pos).mp l
  have b := mul_pos E.b_pos (show 0 < (onArc E p).2 by linarith only [h.high])
  simp only [peak]
  constructor <;> linarith only [k,b]

theorem radial_mono (E : Ell) (x : p.1 = q.1) (l : E.cy ≤ p.2) (m : p.2 ≤ q.2) :
    radialSq E p ≤ radialSq E q := by
  unfold radialSq
  rw [x]
  exact add_le_add_right (pow_le_pow_left₀ (div_nonneg (sub_nonneg.mpr l) E.b_pos.le)
    (div_le_div_of_nonneg_right (by linarith only [m]) E.b_pos.le) _) _

theorem Safe.pos (h : Safe E p) (k : Safe F p)
    (i : radialSq E p < 1) (j : 1 < radialSq F p) : 0 < test E F p :=
  sub_pos.mpr (j.trans_le (radial_mono F rfl (k.outside j).2.le (h.inside i).le))

theorem Safe.neg (h : Safe E p) (near : F.cy-E.cy ≤ E.b/8)
    (i : radialSq F p < 1) (j : 1 < radialSq E p) : test E F p < 0 := by
  have l : F.cy ≤ (peak E p).2 := by
    simp only [peak]
    linarith only [near,mul_lt_mul_of_pos_left h.high E.b_pos,E.b_pos]
  exact sub_neg.mpr ((radial_mono (p := peak E p) (q := p) F rfl l (h.outside j).1.le).trans_lt i)

theorem arc_order (E : Ell) (m : p.1 < q.1) : (onArc E p).1 < (onArc E q).1 :=
  div_lt_div_of_pos_right (sub_lt_sub_right m _) E.a_pos

theorem arc_form (E F : Ell) :
    ∃ a b c d, ∀ p, Safe E p → test E F p = arcForm a b c d (onArc E p) := by
  let A := E.a/F.a
  let B := (E.cx-F.cx)/F.a
  let C := E.b/F.b
  let D := (E.cy-F.cy)/F.b
  refine ⟨A^2-C^2,2*A*B,B^2+C^2+D^2-1,2*C*D,?_⟩
  intro p h
  have x : ((peak E p).1-F.cx)/F.a = A*(onArc E p).1+B := by
    have ea := E.a_pos
    have fa := F.a_pos
    simp only [peak,A,B,onArc,coords]
    field_simp
    ring
  have y : ((peak E p).2-F.cy)/F.b = C*(onArc E p).2+D := by
    simp only [peak,C,D]
    ring
  have u : (onArc E p).2^2 = 1-(onArc E p).1^2 := h.square
  unfold test radialSq arcForm
  rw [x,y]
  linear_combination C^2*u

def ArcSign (E F : Ell) (v : ℝ) (p : Pt) (P : ℝ → Prop) :=
  Safe E p ∧ E.cx ≤ p.1 ∧ P (v*test E F p)

def Exclusive (E F : Ell) (p : Pt) :=
  Safe E p ∧ Safe F p ∧ E.cx ≤ p.1 ∧ radialSq E p < 1 ∧ 1 < radialSq F p

theorem test_five {r s t : Pt} {v : ℝ} (l : p.1 < q.1) (m : q.1 < r.1)
    (n : r.1 < s.1) (o : s.1 < t.1)
    (a : ArcSign E F v p (0 < ·)) (b : ArcSign E F v q (· < 0))
    (c : ArcSign E F v r (0 < ·)) (d : ArcSign E F v s (· < 0))
    (e : ArcSign E F v t (0 < ·)) : False := by
  obtain ⟨A,B,C,D,h⟩ := arc_form E F
  have eq (x) (hx : Safe E x) :
      arcForm (v*A) (v*B) (v*C) (v*D) (onArc E x) = v*test E F x := by
    rw [h x hx]
    unfold arcForm
    ring
  exact (a.1.arc a.2.1).excludes (b.1.arc b.2.1) (c.1.arc c.2.1) (d.1.arc d.2.1)
    (e.1.arc e.2.1) (arc_order E l) (arc_order E m) (arc_order E n) (arc_order E o)
    (v*A) (v*B) (v*C) (v*D)
    (by rw [eq p a.1]; exact a.2.2) (by rw [eq q b.1]; exact b.2.2)
    (by rw [eq r c.1]; exact c.2.2) (by rw [eq s d.1]; exact d.2.2)
    (by rw [eq t e.1]; exact e.2.2)

/-- 选水平中心较小的一方作参考，另一方可在自己的左半边。 -/
theorem no_exclusive_five {r s t : Pt} (ef : F.cy-E.cy ≤ E.b/8) (fe : E.cy-F.cy ≤ F.b/8)
    (l : p.1 < q.1) (m : q.1 < r.1) (n : r.1 < s.1) (o : s.1 < t.1)
    (a : Exclusive E F p) (b : Exclusive F E q) (c : Exclusive E F r)
    (d : Exclusive F E s) (e : Exclusive E F t) : False := by
  rcases le_total E.cx F.cx with h|h
  · have pos (x) (u : Exclusive E F x) : ArcSign E F 1 x (0 < ·) :=
      ⟨u.1,u.2.2.1,by rw [one_mul]; exact u.1.pos u.2.1 u.2.2.2.1 u.2.2.2.2⟩
    have neg (x) (u : Exclusive F E x) : ArcSign E F 1 x (· < 0) :=
      ⟨u.2.1,h.trans u.2.2.1,by rw [one_mul]; exact u.2.1.neg ef u.2.2.2.1 u.2.2.2.2⟩
    exact test_five l m n o (pos _ a) (neg _ b) (pos _ c) (neg _ d) (pos _ e)
  · have pos (x) (u : Exclusive E F x) : ArcSign F E (-1) x (0 < ·) :=
      ⟨u.2.1,h.trans u.2.2.1,by simp only [neg_one_mul,neg_pos]; exact u.2.1.neg fe u.2.2.2.1 u.2.2.2.2⟩
    have neg (x) (u : Exclusive F E x) : ArcSign F E (-1) x (· < 0) :=
      ⟨u.1,u.2.2.1,by simp only [neg_one_mul,neg_lt_zero]; exact u.1.pos u.2.1 u.2.2.2.1 u.2.2.2.2⟩
    exact test_five l m n o (pos _ a) (neg _ b) (pos _ c) (neg _ d) (pos _ e)

end
end EpsNets3D.TwoB.Upper
