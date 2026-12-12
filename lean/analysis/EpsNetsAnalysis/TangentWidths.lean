module

public import EpsNetsAnalysis.SparseLinear

@[expose] public section

namespace EpsNets3D.TangentBucket
noncomputable section
open scoped Classical
open Finset

open Alternation

/-- 高度和横坐标归一化后，r 表示纵半轴的倒数。 -/
def valid (r : ℝ) := 2/3 ≤ r ∧ r ≤ 1
def W (r y : ℝ) := Real.sqrt (r*y*(2-r*y))
def g (r y : ℝ) := Real.sqrt (2/r-y)
def D (a b y : ℝ) := a*g a y-b*g b y

variable {a b x y z : ℝ}

theorem valid.pos (h : valid a) : 0 < a := by unfold valid at h; linarith

theorem gpos (ha : valid a) (hy : y ≤ 3/2) : 0 < g a y := by
  apply Real.sqrt_pos_of_pos
  rw [sub_pos,lt_div_iff₀ ha.pos]
  nlinarith [ha.pos,ha.2]

theorem gsq (ha : valid a) (hy : y ≤ 3/2) : (g a y)^2 = 2/a-y :=
  Real.sq_sqrt (Real.sqrt_pos.mp (gpos ha hy)).le

theorem ganti (_ha : valid a) (hb : valid b) (le : b ≤ a) (x : ℝ) :
    g a x ≤ g b x := by
  apply Real.sqrt_le_sqrt
  linarith only [div_le_div_of_nonneg_left (by norm_num : (0:ℝ) ≤ 2) hb.pos le]

theorem Wg (ha : valid a) (hx : 0 ≤ x) : W a x = Real.sqrt x * (a*g a x) := by
  unfold W g
  rw [show a*x*(2-a*x) = x*(a^2*(2/a-x)) by have := ha.pos; field_simp,
    Real.sqrt_mul hx,Real.sqrt_mul (sq_nonneg a),Real.sqrt_sq ha.pos.le]

theorem wd (ha : valid a) (hb : valid b) (hx : 0 ≤ x) :
    W a x-W b x = Real.sqrt x * D a b x := by
  rw [Wg ha hx,Wg hb hx,D,mul_sub]

theorem gdiff (ha : valid a) (hx : x ≤ 3/2) (hy : y ≤ 3/2) :
    (g a x-g a y)*(g a x+g a y) = y-x := by
  linarith only [gsq ha hx,gsq ha hy]

def H (a b x y : ℝ) := a/(g a x+g a y) - b/(g b x+g b y)

theorem Hge (ha : valid a) (hb : valid b) (le : b ≤ a) (hx : x ≤ 3/2) (hy : y ≤ 3/2) :
    0 ≤ H a b x y := by
  apply sub_nonneg.mpr
  exact div_le_div₀ ha.pos.le le (add_pos (gpos ha hx) (gpos ha hy))
    (add_le_add (ganti ha hb le x) (ganti ha hb le y))

theorem Ddiff (ha : valid a) (hb : valid b) (hx : x ≤ 3/2) (hy : y ≤ 3/2) :
    D a b x - D a b y = (y-x)*H a b x y := by
  have eq {r : ℝ} (h : valid r) : (y-x)*(r/(g r x+g r y)) = r*(g r x-g r y) := by
    rw [← mul_div_assoc,div_eq_iff (add_pos (gpos h hx) (gpos h hy)).ne',mul_assoc r,
      gdiff h hx hy,mul_comm]
  unfold D H
  rw [mul_sub,eq ha,eq hb]
  ring

theorem Hstep (ha : valid a) (hb : valid b) (le : b ≤ a)
    (hxy : x ≤ y) (hyz : y ≤ z) (hz : z ≤ 3/2) : H a b x y ≤ H a b y z := by
  have hy := hyz.trans hz
  have hx := hxy.trans hy
  let F := fun r => (g r x+g r y)*(g r y+g r z)*(g r x+g r z)
  have id {r} (h : valid r) : r/(g r y+g r z) - r/(g r x+g r y) = (z-x)*(r/F r) := by
    have h1 := gpos h hx
    have h2 := gpos h hy
    have h3 := gpos h hz
    unfold F
    field_simp
    linarith only [congrArg (fun v : ℝ => r*v) (gdiff h hx hz)]
  have f : F a ≤ F b := by
    have h1 := gpos ha hx
    have h2 := gpos ha hy
    have h3 := gpos ha hz
    have b1 := gpos hb hx
    have b2 := gpos hb hy
    have b3 := gpos hb hz
    have a1 := ganti ha hb le x
    have a2 := ganti ha hb le y
    have a3 := ganti ha hb le z
    unfold F
    gcongr
  have e : a/F a ≥ b/F b := by
    have h1 := gpos ha hx
    have h2 := gpos ha hy
    have h3 := gpos ha hz
    exact div_le_div₀ ha.pos.le le (by unfold F; positivity) f
  unfold H
  linarith only [id ha,id hb,mul_le_mul_of_nonneg_left e (sub_nonneg.mpr (hxy.trans hyz))]

/-- 半宽差的每个上水平集都是区间。直接比较割线，避免求导与重根分支。 -/
theorem ridge (ha : valid a) (hb : valid b) (le : b ≤ a)
    (hx : 0 < x) (hxy : x ≤ y) (hyz : y ≤ z) (hz : z ≤ 3/2) :
    min (W a x-W b x) (W a z-W b z) ≤ W a y-W b y := by
  by_contra! bad
  rw [lt_min_iff] at bad
  rcases hxy.eq_or_lt with e|e
  · subst y; exact bad.1.false
  rcases hyz.eq_or_lt with f|f
  · subst z; exact bad.2.false
  have py := hx.trans e
  have pz := py.trans f
  have uy := hyz.trans hz
  have ux := hxy.trans uy
  rw [wd ha hb hx.le,wd ha hb py.le,wd ha hb pz.le] at bad
  have sx := Real.sqrt_pos.mpr hx
  have sy := Real.sqrt_pos.mpr py
  have sz := Real.sqrt_pos.mpr pz
  have l := Real.sqrt_le_sqrt hxy
  have r := Real.sqrt_le_sqrt hyz
  have h := Hge ha hb le ux uy
  have h' := Hstep ha hb le hxy hyz hz
  have he := Ddiff ha hb ux uy
  have hf := Ddiff ha hb uy hz
  have pos : 0 ≤ D a b y := by
    by_contra! hn
    have d : D a b z ≤ D a b y := by
      linarith only [hf,mul_nonneg (sub_nonneg.mpr hyz) (h.trans h')]
    exact bad.2.not_ge ((mul_le_mul_of_nonneg_left d sz.le).trans
      (mul_le_mul_of_nonpos_right r hn.le))
  have lhs : D a b y < Real.sqrt x * H a b x y * (Real.sqrt x + Real.sqrt y) := by
    apply lt_of_mul_lt_mul_left _ (sub_nonneg.mpr (Real.sqrt_le_sqrt hxy))
    have sq : (Real.sqrt y-Real.sqrt x)*(Real.sqrt x+Real.sqrt y) = y-x := by
      linarith [Real.sq_sqrt hx.le,Real.sq_sqrt py.le]
    linarith only [bad.1,congrArg (fun v => Real.sqrt x*v) he,
      congrArg (fun v => Real.sqrt x*H a b x y*v) sq]
  have rhs : Real.sqrt z * H a b y z * (Real.sqrt y + Real.sqrt z) < D a b y := by
    apply lt_of_mul_lt_mul_left _ (sub_nonneg.mpr (Real.sqrt_le_sqrt hyz))
    have sq : (Real.sqrt z-Real.sqrt y)*(Real.sqrt y+Real.sqrt z) = z-y := by
      linarith [Real.sq_sqrt py.le,Real.sq_sqrt pz.le]
    linarith only [bad.2,congrArg (fun v => Real.sqrt z*v) hf,
      congrArg (fun v => Real.sqrt z*H a b y z*v) sq]
  have t := l.trans r
  exact (rhs.trans lhs).not_ge (mul_le_mul (mul_le_mul t h' h sz.le) (add_le_add l r)
    (by positivity) (mul_nonneg sz.le (h.trans h')))

theorem Wsq {a x : ℝ} (ha : valid a) (hx : 0 ≤ x) (h : a*x ≤ 2) :
    W a x ^ 2 = a*x*(2-a*x) := Real.sq_sqrt
      (mul_nonneg (mul_nonneg ha.pos.le hx) (sub_nonneg.mpr h))

theorem Wnonneg (a x : ℝ) : 0 ≤ W a x := Real.sqrt_nonneg _

theorem Wbound (a x : ℝ) : W a x ≤ 1 := by
  apply Real.sqrt_le_iff.mpr
  exact ⟨by norm_num, by nlinarith [sq_nonneg (1-a*x)]⟩

theorem low_mono (ha : valid a) (hxy : x ≤ y) (hy : y ≤ 1/8) :
    W a x ≤ W a y := by
  apply Real.sqrt_le_sqrt
  have f := mul_le_mul_of_nonneg_left hxy ha.pos.le
  have k := mul_le_mul_of_nonneg_left hy ha.pos.le
  nlinarith [ha.2]

theorem low_wide (ha : valid a) (_hb : valid b) (le : b ≤ a) (hx : 0 ≤ x) (ux : x ≤ 1/8) :
    W b x ≤ W a x := by
  apply Real.sqrt_le_sqrt
  have f := mul_le_mul_of_nonneg_right le hx
  have k := mul_le_mul_of_nonneg_left ux ha.pos.le
  nlinarith [ha.2]

theorem low_gap (ha : valid a) (hb : valid b) (le : b ≤ a)
    (hx : 0 < x) (hxy : x ≤ y) (hy : y ≤ 1/8) :
    W a x-W b x ≤ W a y-W b y := by
  let G := fun u => a*g a u+b*g b u
  have eq {u : ℝ} (p : 0 < u) (l : u ≤ 1/8) :
      W a u-W b u = (a-b)*(Real.sqrt u*(2-(a+b)*u))/G u := by
    have hu : u ≤ 3/2 := by linarith
    have ga := gpos ha hu
    have gb := gpos hb hu
    have pa := ha.pos
    have pb := hb.pos
    rw [wd ha hb p.le,eq_div_iff (by unfold G; positivity)]
    have fa : a^2*g a u^2 = 2*a-a^2*u := by rw [gsq ha hu]; field_simp
    have fb : b^2*g b u^2 = 2*b-b^2*u := by rw [gsq hb hu]; field_simp
    unfold D G
    linarith only [congrArg (fun v => Real.sqrt u*v) fa,congrArg (fun v => Real.sqrt u*v) fb]
  have px := hxy.trans hy
  have py := hx.trans_le hxy
  have pa := ha.pos
  have pb := hb.pos
  have ga := gpos ha (show y ≤ 3/2 by linarith)
  have gb := gpos hb (show y ≤ 3/2 by linarith)
  have ge : G y ≤ G x := by
    unfold G g
    gcongr
  have num : Real.sqrt x*(2-(a+b)*x) ≤ Real.sqrt y*(2-(a+b)*y) := by
    have h0 : 0 ≤ 2-(a+b)*(x+y+Real.sqrt x*Real.sqrt y) := by
      have f : Real.sqrt x*Real.sqrt y ≤ y := by
        nlinarith [Real.sq_sqrt py.le,Real.sqrt_le_sqrt hxy,Real.sqrt_nonneg y]
      nlinarith [ha.2,hb.2,mul_le_mul_of_nonneg_left (show x+y+Real.sqrt x*Real.sqrt y ≤ 3/8
        by linarith) (add_nonneg pa.le pb.le)]
    have f := mul_nonneg (sub_nonneg.mpr (Real.sqrt_le_sqrt hxy)) h0
    linarith only [f,congrArg (fun v => (a+b)*Real.sqrt y*v) (Real.sq_sqrt hx.le),
      congrArg (fun v => (a+b)*Real.sqrt x*v) (Real.sq_sqrt py.le)]
  rw [eq hx px,eq py hy]
  apply div_le_div₀ _ (mul_le_mul_of_nonneg_left num (sub_nonneg.mpr le)) (by unfold G; positivity) ge
  have e : 0 ≤ 2-(a+b)*y := by nlinarith [ha.2,hb.2]
  exact mul_nonneg (sub_nonneg.mpr le) (mul_nonneg (Real.sqrt_nonneg _) e)

theorem high_mono (ha : valid a) (hx : 3/2 ≤ x) (hxy : x ≤ y) :
    W a y ≤ W a x := by
  apply Real.sqrt_le_sqrt
  have e : 1 ≤ a*x := by nlinarith [ha.1]
  nlinarith [mul_le_mul_of_nonneg_left hxy ha.pos.le]

theorem high_wide (ha : valid a) (_hb : valid b) (le : a ≤ b) (hx : 3/2 ≤ x) :
    W b x ≤ W a x := by
  apply Real.sqrt_le_sqrt
  have e : 1 ≤ a*x := by nlinarith [ha.1]
  nlinarith [mul_le_mul_of_nonneg_right le (show 0 ≤ x by linarith)]

theorem high_gap (ha : valid a) (hb : valid b) (le : a ≤ b)
    (hx : 3/2 ≤ x) (hxy : x ≤ y) (py : 0 < W b y) :
    W a x-W b x ≤ W a y-W b y := by
  have px : 0 ≤ x := by linarith
  have yy := px.trans hxy
  have by2 : b*y ≤ 2 := by
    have e := Real.sqrt_pos.mp py
    by_contra! h
    exact e.not_ge (mul_nonpos_of_nonneg_of_nonpos (mul_nonneg hb.pos.le yy) (by linarith))
  have ay := (mul_le_mul_of_nonneg_right le yy).trans by2
  have ax := (mul_le_mul_of_nonneg_left hxy ha.pos.le).trans ay
  have bx := (mul_le_mul_of_nonneg_left hxy hb.pos.le).trans by2
  have ma := high_mono ha hx hxy
  have mb := high_mono hb hx hxy
  have p : 0 ≤ (b-a)*(y-x)*((a+b)*(y+x)-2) := by
    apply mul_nonneg (mul_nonneg (sub_nonneg.mpr le) (sub_nonneg.mpr hxy))
    nlinarith [ha.1,hb.1]
  have h : (W a x-W b x)*(W a x+W b x) ≤ (W a y-W b y)*(W a y+W b y) := by
    linarith only [p,Wsq ha px ax,Wsq ha yy ay,Wsq hb px bx,Wsq hb yy by2]
  apply le_of_mul_le_mul_right _ (add_pos_of_nonneg_of_pos (Wnonneg a y) py)
  exact (mul_le_mul_of_nonneg_left (add_le_add ma mb)
    (sub_nonneg.mpr (high_wide ha hb le hx))).trans h

end
end EpsNets3D.TangentBucket
