module

public import EpsNetsAnalysis.TwoB.ChordAxis

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {A B M S T r s t w : ℝ} {u v f g : Pt}

/-- 沿着一条单位方向的弦，分别记录两端点的严格内侧或外侧条件。 -/
def BothIn (S a x r s : ℝ) : Prop :=
  r*x + r^2*a < S ∧ -s*x + s^2*a < S

def BothOut (S a x r s : ℝ) : Prop :=
  S < r*x + r^2*a ∧ S < -s*x + s^2*a

theorem BothIn.middle {a x : ℝ} (h : BothIn S a x r s)
    (p : 0 < r) (q : 0 < s) : r*s*a < S := by
  apply lt_of_mul_lt_mul_left _ (add_pos p q).le
  linarith only [mul_lt_mul_of_pos_left h.1 q,mul_lt_mul_of_pos_left h.2 p]

theorem BothOut.middle {a x : ℝ} (h : BothOut S a x r s)
    (p : 0 < r) (q : 0 < s) : S < r*s*a := by
  apply lt_of_mul_lt_mul_left _ (add_pos p q).le
  linarith only [mul_lt_mul_of_pos_left h.1 q,mul_lt_mul_of_pos_left h.2 p]

theorem radius_small {x : ℝ} (b : |x| ≤ 4) (h : r*x+r^2*1 < S)
    (p : 0 < r) (a : S ≤ 1) : r ≤ 5 := by
  by_contra! f
  nlinarith only [h,mul_le_mul_of_nonneg_left (abs_le.mp b).1 p.le,a,f]

theorem radius_large {x : ℝ} (b : |x| ≤ 4) (h : S < w*x+w^2*1)
    (p : 0 < w) (a : S ≤ 1) (m : t*w ≤ 4*S) (pt : 0 < t) : t ≤ 20 := by
  rcases le_total w 1 with e|e
  · apply le_of_mul_le_mul_right _ p
    nlinarith only [h,m,mul_le_mul_of_nonneg_left (abs_le.mp b).2 p.le,
      mul_le_mul_of_nonneg_left e p.le]
  · linarith only [mul_le_mul_of_nonneg_left e pt.le,m,a]

theorem BothOut.estimate {a x : ℝ} (h : BothOut 0 a x r s)
    (p : 0 < r) (q : 0 < s) (u : r ≤ 20) (v : s ≤ 20) :
    0 < a ∧ |x| ≤ 20*a := by
  have g := pos_of_mul_pos_right (h.middle p q) (mul_pos p q).le
  refine ⟨g,abs_le.mpr ⟨?_,?_⟩⟩
  · apply le_of_mul_le_mul_left _ p
    linarith only [h.1,mul_le_mul_of_nonneg_left u (mul_pos p g).le]
  · apply le_of_mul_le_mul_left _ q
    linarith only [h.2,mul_le_mul_of_nonneg_left v (mul_pos q g).le]

theorem chord_one {x y a d : ℝ} (h : BothIn S 1 x r s) (l : BothOut T a y r s)
    (e : d*S = T) (p : 0 < r) (q : 0 < s) (u : r ≤ 20) (v : s ≤ 20) (a0 : 0 < d) :
    d < a ∧ |y-d*x| ≤ 20*(a-d) := by
  have b : BothOut 0 (a-d) (y-d*x) r s := by
    constructor
    · linarith only [e,l.1,mul_lt_mul_of_pos_left h.1 a0]
    · linarith only [e,l.2,mul_lt_mul_of_pos_left h.2 a0]
  obtain ⟨b1,b2⟩ := b.estimate p q u v
  exact ⟨sub_pos.mp b1,b2⟩

theorem chord_two {x y a d : ℝ} (h : BothOut S 1 x r s) (l : BothIn T a y r s)
    (e : d*S = T) (p : 0 < r) (q : 0 < s) (u : r ≤ 20) (v : s ≤ 20) (a0 : 0 < d) :
    a < d ∧ |y-d*x| ≤ 20*(d-a) := by
  have b : BothOut 0 (d-a) (d*x-y) r s := by
    constructor
    · linarith only [e,l.1,mul_lt_mul_of_pos_left h.1 a0]
    · linarith only [e,l.2,mul_lt_mul_of_pos_left h.2 a0]
  obtain ⟨b1,b2⟩ := b.estimate p q u v
  rw [abs_sub_comm]
  exact ⟨sub_pos.mp b1,b2⟩

theorem add_grad {d x y : ℝ} (h : |y-d*x| ≤ 40*M)
    (px : |x| ≤ 2) (a : 0 < d) (b : d ≤ M) : y^2 ≤ (42*M)^2 := by
  have z : |y| ≤ 42*M := by
    obtain ⟨l,r⟩ := abs_le.mp px
    obtain ⟨u,v⟩ := abs_le.mp h
    exact abs_le.mpr (by
      constructor <;> linarith only [mul_le_mul_of_nonneg_left l a.le,
        mul_le_mul_of_nonneg_left r a.le,u,v,b])
  simpa only [sq_abs] using pow_le_pow_left₀ (abs_nonneg _) z 2

theorem Narrow.exclude (a : Narrow A B M)
    (x : pairSq u = 1) (y : pairSq v = 1)
    (p : 0 < r) (q : 0 < s) (l : 0 < t) (m : 0 < w)
    (sa : S ≤ 1) (fx : |f.1| ≤ 2) (fy : |f.2| ≤ 2)
    (g0 : M*(1-T) ≤ pairSq g)
    (h : BothIn S 1 (dot f u) r s) (h' : BothOut S 1 (dot f v) t w)
    (k : BothOut T (quad A B u) (dot g u) r s) (k' : BothIn T (quad A B v) (dot g v) t w) :
    False := by
  have s0 : r*s < S := by simpa only [mul_one] using h.middle p q
  have sp := (mul_pos p q).trans s0
  have z : T < M*S := by
    apply (k.middle p q).trans_le
    rw [mul_comm M]
    exact mul_le_mul s0.le (a.hi x) (by linarith only [a.lo x,a.pos]) sp.le
  have yv := k'.middle l m
  have tp := (mul_pos (mul_pos l m) (by linarith only [a.lo y,a.pos] : 0 < quad A B v)).trans yv
  have tw : t*w ≤ 4*S := by
    apply le_of_mul_le_mul_right _ a.pos
    linarith only [mul_le_mul_of_nonneg_left (a.lo y) (mul_pos l m).le,yv,z]
  let d := T/S
  have dp : 0 < d := div_pos tp sp
  have dm : d ≤ M := (div_le_iff₀ sp).mpr z.le
  have ds : d*S = T := div_mul_cancel₀ _ sp.ne'
  have mu := dot_bound fx fy x
  have mv := dot_bound fx fy y
  have rs := radius_small mu h.1 p sa
  have ss := radius_small (x := -dot f u) (by rwa [abs_neg])
    (by linarith only [h.2]) q sa
  have tr := radius_large (x := -dot f v) (by rwa [abs_neg])
    (by linarith only [h'.2]) m sa tw l
  have wr := radius_large mv h'.1 l sa (by rwa [mul_comm w] : w*t ≤ 4*S) m
  obtain ⟨hi,i⟩ := chord_one h k ds p q (by linarith only [rs]) (by linarith only [ss]) dp
  obtain ⟨lo,j⟩ := chord_two h' k' ds l m tr wr dp
  let F := (g.1-d*f.1,g.2-d*f.2)
  have e (o) : dot F o = dot g o-d*dot f o := by unfold dot F; ring
  obtain ⟨ga,gb⟩ := a.recover_both (f := F) (S := d) x y (lo.trans hi)
    (by rwa [e]) (by rwa [e])
  have gx := add_grad (y := g.1) ga fx dp dm
  have gy := add_grad (y := g.2) gb fy dp dm
  have hM : T ≤ M := z.le.trans (mul_le_of_le_one_right a.pos.le sa)
  unfold pairSq at g0
  linarith only [g0,gx,gy,mul_le_mul_of_nonneg_left hM a.pos.le,
    mul_le_mul_of_nonneg_left a.small a.pos.le,a.pos]

end
end EpsNets3D.TwoB.Upper
