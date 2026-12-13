module

public import EpsNetsAnalysis.TwoB.ChordEllipse

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {p q r s t : Pt}

/-- 单位圆闭右半边的上弧，右端点不取。 -/
structure Arc (p : Pt) : Prop where
  nonneg : 0 ≤ p.1
  high : 0 < p.2
  circle : pairSq p = 1

def sec (p q : Pt) (f : Pt → ℝ) := (f q-f p)/(q.1-p.1)
def bend (p q r s : Pt) (f : Pt → ℝ) := sec p q f + sec r s f - sec p r f - sec q s f
def tangentHalf (p : Pt) := p.1/(1+p.2)

theorem Arc.low (a : Arc p) : p.1 < 1 := by
  have h := a.circle
  unfold pairSq at h
  nlinarith only [h,sq_pos_of_pos a.high]

theorem Arc.down (a : Arc p) (b : Arc q) (e : p.1 < q.1) : q.2 < p.2 := by
  have h := a.circle
  have k := b.circle
  unfold pairSq at h k
  nlinarith only [h,k,a.high,b.high,mul_pos (sub_pos.mpr e)
    (add_pos_of_nonneg_of_pos a.nonneg (a.nonneg.trans_lt e))]

theorem Arc.bounds (a : Arc p) : 0 ≤ tangentHalf p ∧ tangentHalf p < 1 := by
  have h := a.high
  exact ⟨div_nonneg a.nonneg (by linarith),
    (div_lt_one (by linarith : 0 < 1+p.2)).mpr (by linarith only [a.low,h])⟩

theorem Arc.mono (a : Arc p) (b : Arc q) (e : p.1 < q.1) :
    tangentHalf p < tangentHalf q := by
  have h := a.down b e
  have i : 0 < 1+q.2 := by linarith only [b.high]
  have j : 0 < 1+p.2 := by linarith only [a.high]
  apply (div_lt_div_iff₀ j i).mpr
  exact (mul_lt_mul_of_pos_right e i).trans
    (mul_lt_mul_of_pos_left (by linarith only [h]) (a.nonneg.trans_lt e))

theorem Arc.den (a : Arc p) (b : Arc q) : 0 < 1-tangentHalf p*tangentHalf q :=
  sub_pos.mpr ((mul_le_of_le_one_right a.bounds.1 b.bounds.2.le).trans_lt a.bounds.2)

theorem Arc.secant (a : Arc p) (b : Arc q) (e : p.1 ≠ q.1) :
    sec p q Prod.snd = -(tangentHalf p+tangentHalf q)/(1-tangentHalf p*tangentHalf q) := by
  have h := a.circle
  have k := b.circle
  unfold pairSq at h k
  unfold sec
  rw [div_eq_div_iff (sub_ne_zero.mpr e.symm) (a.den b).ne']
  have i : 0 < 1+q.2 := by linarith only [b.high]
  have j : 0 < 1+p.2 := by linarith only [a.high]
  unfold tangentHalf
  field_simp
  linear_combination -(1+q.2)*h + (1+p.2)*k

def denPair (p q r : Pt) := (1-tangentHalf p*tangentHalf q)*(1-tangentHalf p*tangentHalf r)

theorem Arc.sec_diff (a : Arc p) (b : Arc q) (c : Arc r)
    (l : p.1 ≠ q.1) (m : p.1 ≠ r.1) :
    sec p q Prod.snd - sec p r Prod.snd =
      (tangentHalf r-tangentHalf q)*(1+(tangentHalf p)^2)/denPair p q r := by
  rw [a.secant b l,a.secant c m]
  have h := a.den b
  have k := a.den c
  unfold denPair
  field_simp
  ring

theorem sec_swap (p q : Pt) (f : Pt → ℝ) : sec p q f = sec q p f := by
  unfold sec
  rw [← neg_div_neg_eq,neg_sub,neg_sub]

theorem Arc.divide (a : Arc p) (b : Arc q) (c : Arc r) (d : Arc s)
    (l : p.1 < s.1) : denPair s q r ≤ denPair p q r := by
  have m := a.mono d l
  have q0 := mul_le_mul_of_nonneg_right m.le b.bounds.1
  have r0 := mul_le_mul_of_nonneg_right m.le c.bounds.1
  exact mul_le_mul (sub_le_sub_left q0 _) (sub_le_sub_left r0 _) (d.den c).le (a.den b).le

theorem Arc.negative (a : Arc p) (b : Arc q) (c : Arc r) (d : Arc s)
    (l : p.1 < q.1) (m : q.1 < r.1) (n : r.1 < s.1) :
    bend p q r s Prod.snd < 0 := by
  have e : bend p q r s Prod.snd = (sec p q Prod.snd-sec p r Prod.snd) -
      (sec s q Prod.snd-sec s r Prod.snd) := by
    unfold bend
    rw [sec_swap s q,sec_swap s r]
    ring
  rw [e,a.sec_diff b c l.ne (l.trans m).ne,
    d.sec_diff b c (m.trans n).ne.symm n.ne.symm,sub_neg]
  have h := a.mono d (l.trans (m.trans n))
  have k : tangentHalf p ^ 2 < tangentHalf s ^ 2 :=
    pow_lt_pow_left₀ h a.bounds.1 (by decide)
  have v := sub_pos.mpr (b.mono c m)
  have i : 0 < denPair p q r := mul_pos (a.den b) (a.den c)
  have j : 0 < denPair s q r := mul_pos (d.den b) (d.den c)
  apply (div_lt_div_iff₀ i j).mpr
  exact lt_of_lt_of_le
    (mul_lt_mul_of_pos_right (mul_lt_mul_of_pos_left (add_lt_add_right k 1) v) j)
    (mul_le_mul_of_nonneg_left (a.divide b c d (l.trans (m.trans n))) (by positivity))

def arcForm (a b c d : ℝ) (p : Pt) := a*p.1^2 + b*p.1 + c + d*p.2

theorem sec_form (a b c d : ℝ) (l : p.1 < q.1) :
    sec p q (arcForm a b c d) = a*(p.1+q.1)+b+d*sec p q Prod.snd := by
  have h := sub_pos.mpr l
  unfold sec arcForm
  field_simp
  ring

theorem bend_form (a b c d : ℝ) (l : p.1 < q.1) (m : q.1 < r.1) (n : r.1 < s.1) :
    bend p q r s (arcForm a b c d) = d*bend p q r s Prod.snd := by
  unfold bend
  rw [sec_form _ _ _ _ l,sec_form _ _ _ _ n,sec_form _ _ _ _ (l.trans m),
    sec_form _ _ _ _ (m.trans n)]
  ring

theorem bend_neg (f : Pt → ℝ) : bend p q r s (-f) = -bend p q r s f := by
  have e (u v : Pt) : sec u v (-f) = -sec u v f := by
    simp only [sec,Pi.neg_apply]
    ring
  unfold bend
  rw [e,e,e,e]
  ring

theorem bend_sign (f : Pt → ℝ) (l : p.1 < q.1) (m : q.1 < r.1) (n : r.1 < s.1)
    (i : 0 < f p) (j : f q < 0) (k : 0 < f r) (u : f s < 0) :
    bend p q r s f < 0 := by
  have a := div_lt_div_of_pos_left i (sub_pos.mpr l) (by linarith only [m] : q.1-p.1 < r.1-p.1)
  have b := div_lt_div_of_pos_left (neg_pos.mpr u) (sub_pos.mpr n)
    (by linarith only [m] : s.1-r.1 < s.1-q.1)
  rw [neg_div,neg_div] at b
  unfold bend sec
  simp only [sub_div]
  linarith only [a,b,div_neg_of_neg_of_pos j (sub_pos.mpr l),
    div_neg_of_neg_of_pos j (sub_pos.mpr (m.trans n)),div_pos k (sub_pos.mpr n),
    div_pos k (sub_pos.mpr (l.trans m))]

theorem Arc.excludes (h : Arc p) (i : Arc q) (j : Arc r) (k : Arc s) (w : Arc t)
    (l : p.1 < q.1) (m : q.1 < r.1) (n : r.1 < s.1) (u : s.1 < t.1)
    (a b c d : ℝ) (x : 0 < arcForm a b c d p) (y : arcForm a b c d q < 0)
    (z : 0 < arcForm a b c d r) (v : arcForm a b c d s < 0)
    (o : 0 < arcForm a b c d t) : False := by
  have g := bend_sign _ l m n x y z v
  have f := bend_sign (-(arcForm a b c d)) m n u (neg_pos.mpr y) (neg_lt_zero.mpr z)
    (neg_pos.mpr v) (neg_lt_zero.mpr o)
  rw [bend_neg,bend_form _ _ _ _ m n u,neg_lt_zero] at f
  rw [bend_form _ _ _ _ l m n] at g
  rcases le_total d 0 with e|e
  · exact g.not_ge (mul_nonneg_of_nonpos_of_nonpos e (h.negative i j k l m n).le)
  · exact f.not_ge (mul_nonpos_of_nonneg_of_nonpos e (i.negative j k w m n u).le)

end
end EpsNets3D.TwoB.Upper
