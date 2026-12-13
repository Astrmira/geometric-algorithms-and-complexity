module

public import EpsNetsAnalysis.TwoB.CircleBasis

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset

open Upper Filter Topology

variable {t r u v l h ρ : ℝ} {c : CubicPoly}

def coeff (r : ℝ) (c : CubicPoly) := 1+r*c.c3/4
def left (t r : ℝ) (c : CubicPoly) :=
  r*(t^2*c.c1/4-t*c.c2/4+c.c3/8)/coeff r c
def down (t r : ℝ) (c : CubicPoly) := r*direction t c
def gap (t r : ℝ) (c : CubicPoly) :=
  coeff r c * left t r c ^ 2 + down t r c ^ 2 + 2 + 2*r*(t^3*c.c0+t*c.c2/2+c.c3/8)

def wide (t r : ℝ) (c : CubicPoly) := Real.sqrt (gap t r c / coeff r c)
def tall (t r : ℝ) (c : CubicPoly) := Real.sqrt (gap t r c)

@[simp] theorem coeff0 (c : CubicPoly) : coeff 0 c = 1 := by simp [coeff]
@[simp] theorem left0 (t : ℝ) (c : CubicPoly) : left t 0 c = 0 := by simp [left]
@[simp] theorem down0 (t : ℝ) (c : CubicPoly) : down t 0 c = 0 := by simp [down]
@[simp] theorem gap0 (t : ℝ) (c : CubicPoly) : gap t 0 c = 2 := by simp [gap]
@[simp] theorem wide0 (t : ℝ) (c : CubicPoly) : wide t 0 c = Real.sqrt 2 := by simp [wide]
@[simp] theorem tall0 (t : ℝ) (c : CubicPoly) : tall t 0 c = Real.sqrt 2 := by simp [tall]

theorem complete_square (x y : ℝ) (a : 0 < coeff r c) :
    test t r c x y =
      coeff r c * (x-left t r c)^2 + (y-down t r c)^2 - gap t r c := by
  have e : coeff r c * left t r c = r*(t^2*c.c1/4-t*c.c2/4+c.c3/8) := by
    unfold left
    field_simp
  unfold test basis gap
  have d : coeff r c = 1+r*c.c3/4 := rfl
  have b : down t r c = r*(-t^2*c.c1/4-t*c.c2/4-c.c3/8) := rfl
  linear_combination 2*x*e + 2*y*b - x^2*d

theorem cont_coeff (c : CubicPoly) : ContinuousAt (fun r => coeff r c) 0 := by
  unfold coeff
  fun_prop

theorem cont_left (t : ℝ) (c : CubicPoly) : ContinuousAt (fun r => left t r c) 0 := by
  unfold left
  exact ContinuousAt.div (by fun_prop) (cont_coeff c) (by simp)

theorem cont_down (t : ℝ) (c : CubicPoly) : ContinuousAt (fun r => down t r c) 0 := by
  unfold down
  fun_prop

theorem cont_gap (t : ℝ) (c : CubicPoly) : ContinuousAt (fun r => gap t r c) 0 := by
  have a := cont_left t c
  have b := cont_down t c
  have d := cont_coeff c
  unfold gap
  fun_prop

theorem cont_wide (t : ℝ) (c : CubicPoly) : ContinuousAt (fun r => wide t r c) 0 :=
  ((cont_gap t c).div (cont_coeff c) (by simp)).sqrt

theorem cont_tall (t : ℝ) (c : CubicPoly) : ContinuousAt (fun r => tall t r c) 0 :=
  (cont_gap t c).sqrt

def draw (hu : 0 < u) (hv : 0 < v) (a : 0 < coeff r c) (g : 0 < gap t r c) : Ell :=
  ⟨u*left t r c,v*down t r c,u*wide t r c,v*tall t r c,
    mul_pos hu (Real.sqrt_pos.mpr (div_pos g a)),mul_pos hv (Real.sqrt_pos.mpr g)⟩

def data (u v t r : ℝ) (p : Pt) : Pt := (u*X (t*p.1),v*up t r p)

theorem score (hu : 0 < u) (hv : 0 < v) (a : 0 < coeff r c) (g : 0 < gap t r c)
    (x y : ℝ) :
    radialSq (draw hu hv a g) (u*x,v*y) - 1 = test t r c x y / gap t r c := by
  simp only [radialSq,draw,← mul_sub,mul_div_mul_left _ _ hu.ne',mul_div_mul_left _ _ hv.ne',
    wide,tall,div_pow,Real.sq_sqrt (div_pos g a).le,Real.sq_sqrt g.le]
  rw [complete_square x y a]
  field_simp

theorem transfer (hu : 0 < u) (hv : 0 < v) (a : 0 < coeff r c) (g : 0 < gap t r c)
    (p : Pt) :
    radialSq (draw hu hv a g) (data u v t r p) - 1 =
      2*r*t^3*residual t r c p / gap t r c := by
  unfold data
  rw [score,read_test]

/-- 同一枚轴平行椭圆附近的严格查询，参数窗宽与点数、尺度均可分开指定。 -/
def Near (l h u v ρ : ℝ) (E : Ell) :=
  l*E.b < E.a ∧ E.a < h*E.b ∧ E.contains (0,0) ∧
  |E.cx| < ρ ∧ |E.cy| < ρ ∧
  |E.a-u*Real.sqrt 2| < ρ ∧ |E.b-v*Real.sqrt 2| < ρ

theorem near_draw (t : ℝ) (c : CubicPoly) (hu : 0 < u) (hv : 0 < v)
    (lo : l*v < u) (hi : u < h*v) (b : 0 < ρ) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), ∃ (a : 0 < coeff r c) (g : 0 < gap t r c),
      Near l h u v ρ (draw hu hv a g) := by
  have sq : 0 < Real.sqrt 2 := by positivity
  have a := near0 (cont_coeff c) (coeff0 _)
  have g := near0 (cont_gap t c) (gap0 _ _)
  have f := (near0 (cont_wide t c) (wide0 _ _)).const_mul u
  have k := (near0 (cont_tall t c) (tall0 _ _)).const_mul v
  have x := ((near0 (cont_left t c) (left0 _ _)).const_mul u).abs
  have y := ((near0 (cont_down t c) (down0 _ _)).const_mul v).abs
  have w := (f.sub_const (u*Real.sqrt 2)).abs
  have z := (k.sub_const (v*Real.sqrt 2)).abs
  have j := (k.const_mul l).eventually_lt f (by
    rw [← mul_assoc]; exact mul_lt_mul_of_pos_right lo sq)
  have i := f.eventually_lt (k.const_mul h) (by
    rw [← mul_assoc]; exact mul_lt_mul_of_pos_right hi sq)
  have q : Tendsto (fun r => test t r c 0 0) (𝓝[>] (0:ℝ)) (𝓝 (-2)) := by
    exact near0 (by unfold test; fun_prop) (by simp [test])
  filter_upwards [a.eventually_const_lt zero_lt_one,g.eventually_const_lt (by norm_num : (0:ℝ)<2),
    j,i,q.eventually_lt_const (by norm_num : (-2:ℝ) < 0),x.eventually_lt_const (by simpa using b),
    y.eventually_lt_const (by simpa using b),w.eventually_lt_const (by simpa using b),
    z.eventually_lt_const (by simpa using b)] with r a g d e o x y w z
  refine ⟨a,g,d,e,?_,x,y,w,z⟩
  have s := score hu hv a g 0 0
  simp only [mul_zero] at s
  rw [← radial_lt,← sub_neg,s]
  exact div_neg_of_neg_of_pos o g

end
end EpsNets3D.TwoB.Patch
