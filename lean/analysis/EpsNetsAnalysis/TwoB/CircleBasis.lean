module

public import EpsNetsAnalysis.TwoB.ChartOpen

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Upper Filter Topology

def denom (s : ℝ) := 1 + s^2
def X (s : ℝ) := (1+2*s-s^2)/denom s
def Y (s : ℝ) := (1-2*s-s^2)/denom s

theorem dpos (s : ℝ) : 0 < denom s := by unfold denom; positivity

@[simp] theorem x0 : X 0 = 1 := by norm_num [X,denom]
@[simp] theorem y0 : Y 0 = 1 := by norm_num [Y,denom]

theorem circle (s : ℝ) : X s ^ 2 + Y s ^ 2 = 2 := by
  have b := dpos s
  unfold X Y
  field_simp
  unfold denom
  ring

theorem base_inj {s t : ℝ} (a : X s = X t) (b : Y s = Y t) : s = t := by
  have u := dpos s
  have v := dpos t
  simp only [X,Y] at a b
  field_simp at a b
  have z : s*denom t = t*denom s := by linarith only [a,b]
  have w : denom t = denom s := by
    unfold denom at *
    linarith only [a,b]
  rw [w] at z
  exact mul_right_cancel₀ u.ne' z

theorem base_support {s t : ℝ} (h : s ≠ t) : X s*X t + Y s*Y t < 2 := by
  have w : 0 < (X s-X t)^2+(Y s-Y t)^2 := by
    by_cases a : X s = X t
    · have b : Y s ≠ Y t := fun e => h (base_inj a e)
      exact add_pos_of_nonneg_of_pos (sq_nonneg _) (sq_pos_of_ne_zero (sub_ne_zero.mpr b))
    exact add_pos_of_pos_of_nonneg (sq_pos_of_ne_zero (sub_ne_zero.mpr a)) (sq_nonneg _)
  linarith only [circle s,circle t,w]

/-- 在圆上可独立控制常数、一次、二次和三次主项的四个函数。 -/
def basis (t : ℝ) (c : CubicPoly) (x y : ℝ) :=
  t^3*c.c0+t^2*c.c1*(x-y)/4+t*c.c2*(2-x-y)/4+c.c3*(x-y-x^2+1)/8

def reading (t : ℝ) (c : CubicPoly) (x : ℝ) :=
  c.c0+c.c1*x/denom (t*x)+c.c2*x^2/denom (t*x)+c.c3*x^3/denom (t*x)^2

theorem trace_basis (t : ℝ) (c : CubicPoly) (x : ℝ) :
    basis t c (X (t*x)) (Y (t*x)) = t^3 * reading t c x := by
  have d := dpos (t*x)
  unfold basis X Y reading
  field_simp
  unfold denom
  ring

def direction (t : ℝ) (c : CubicPoly) :=
  -t^2*c.c1/4-t*c.c2/4-c.c3/8

theorem raise_basis (t : ℝ) (c : CubicPoly) (x y h : ℝ) :
    basis t c x (y+h) = basis t c x y + h*direction t c := by
  unfold basis direction
  ring

def test (t r : ℝ) (c : CubicPoly) (x y : ℝ) :=
  x^2+y^2-2-2*r*basis t c x y

def up (t r : ℝ) (p : Pt) := Y (t*p.1) + r*t^3*p.2

def residual (t r : ℝ) (c : CubicPoly) (p : Pt) :=
  Y (t*p.1)*p.2 + r*t^3*p.2^2/2 - reading t c p.1 - r*p.2*direction t c

theorem read_test (t r : ℝ) (c : CubicPoly) (p : Pt) :
    test t r c (X (t*p.1)) (up t r p) = 2*r*t^3*residual t r c p := by
  unfold test up residual
  rw [raise_basis,trace_basis]
  linear_combination circle (t*p.1)

theorem residual_zero (c : CubicPoly) (p : Pt) :
    residual 0 0 c p = p.2 - c.eval p.1 := by
  simp [residual,reading,denom,CubicPoly.eval]
  ring

theorem cont_x (x : ℝ) : Continuous (fun t => X (t*x)) := by
  unfold X
  exact Continuous.div (by fun_prop) (show Continuous (fun t => denom (t*x)) by unfold denom; fun_prop)
    (fun t => (dpos _).ne')

theorem cont_y (x : ℝ) : Continuous (fun t => Y (t*x)) := by
  unfold Y
  exact Continuous.div (by fun_prop) (show Continuous (fun t => denom (t*x)) by unfold denom; fun_prop)
    (fun t => (dpos _).ne')

theorem cont_read (x : ℝ) (c : CubicPoly) : Continuous fun t => reading t c x := by
  have w : Continuous (fun t => denom (t*x)) := by unfold denom; fun_prop
  unfold reading
  exact ((continuous_const.add (continuous_const.div w (fun _ => (dpos _).ne'))).add
    (continuous_const.div w (fun _ => (dpos _).ne'))).add
    (continuous_const.div (w.pow 2) (fun _ => pow_ne_zero _ (dpos _).ne'))

theorem cont_initial (p : Pt) (c : CubicPoly) : Continuous fun t => residual t 0 c p := by
  simp only [residual,zero_mul,zero_div,add_zero,sub_zero]
  exact ((cont_y _).mul continuous_const).sub (cont_read _ _)

theorem cont_final (p : Pt) (t : ℝ) (c : CubicPoly) : Continuous fun r => residual t r c p := by
  unfold residual
  fun_prop

theorem near0 {f : ℝ → ℝ} {a : ℝ} (h : ContinuousAt f 0) (e : f 0 = a) :
    Tendsto f (𝓝[>] (0:ℝ)) (𝓝 a) :=
  e ▸ h.continuousWithinAt

end
end EpsNets3D.TwoB.Patch
