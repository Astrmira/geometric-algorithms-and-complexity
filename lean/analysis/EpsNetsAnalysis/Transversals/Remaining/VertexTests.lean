module

public import EpsNetsAnalysis.Transversals.Remaining.FeaturePrice

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k h : ℕ} {g : Input n k}

structure Copies (k h : ℕ) where
  w : Fin (k+1) → Word h
  code : Code w
  pos : 0 < h

abbrev Axis (h : ℕ) := Unit ⊕ Fin 9 ⊕ Fin (8*h)
def Input.b (g : Input n k) := limit g.point
def Input.mult (g : Input n k) := g.b^2+g.b
def Input.multiplier (g : Input n k) := limit g.coeff

def vertex (g : Input n k) (h : ℕ) (u : Fin n) : Vec (Axis h) :=
  join (one g.b) (join (g.point u) 0)

def demand (g : Input n k) (r : Copies k h) (t : Check n k) (j : Fin (k+1)) : Vec (Axis h) :=
  times g.mult (join 0 (join (g.coeff t) (times g.multiplier (sign (r.w j)))))

theorem axis_count (h : ℕ) : Fintype.card (Axis h) = 10 + 8*h := by
  simp [Axis];omega

theorem Input.big (g : Input n k) : 3 ≤ g.b := limit_ge _
theorem Input.mult_pos (g : Input n k) : 0 < g.mult := by
  unfold mult
  linarith [g.big,_root_.sq_nonneg g.b]

theorem vertex_size (g : Input n k) (h : ℕ) (u : Fin n) :
    0 < sq (vertex g h u) ∧ sq (vertex g h u) < g.mult := by
  have a := g.big
  have b : sq (g.point u) < g.b := limit_above _ _
  simp only [vertex,join_sq,one_sq,sq_nil,add_zero,Input.mult]
  constructor <;> nlinarith [sq_nonneg (g.point u)]

theorem vertex_gain (g : Input n k) (h : ℕ) (u v : Fin n) :
    0 < gain (vertex g h u) (vertex g h v) := by
  have b : sq (g.point u) < g.b := limit_above _ _
  simp only [vertex,gain,join_sq,one_sq,sq_nil,join_inner,one_inner,inner_zero,add_zero]
  nlinarith [g.cross_positive u v,g.big]

theorem pay_sign (g : Input n k) (r : Copies k h) (u : Fin n) (t : Check n k) (j : Fin (k+1)) :
    gain (vertex g h u) (demand g r t j) =
    2*g.mult*innerZ (g.point u) (g.coeff t) - sq (vertex g h u) := by
  unfold gain demand
  rw [scale_right]
  simp only [vertex,join_inner,inner_zero,zero_inner,zero_add,add_zero]
  ring

theorem meets (g : Input n k) (r : Copies k h) (u : Fin n) (t : Check n k) (j : Fin (k+1))
    (s : g.pass u t) :
    0 < gain (vertex g h u) (demand g r t j) := by
  rw [pay_sign]
  have p : 1 ≤ innerZ (g.point u) (g.coeff t) := (g.test _ _).mpr s
  nlinarith only [mul_le_mul_of_nonneg_left p g.mult_pos.le,g.mult_pos,(vertex_size g h u).2]

theorem misses (g : Input n k) (r : Copies k h) (u : Fin n) (t : Check n k) (j : Fin (k+1))
    (s : ¬g.pass u t) :
    gain (vertex g h u) (demand g r t j) < 0 := by
  rw [pay_sign]
  linarith only [mul_nonpos_of_nonneg_of_nonpos g.mult_pos.le (g.failed u t s),
    (vertex_size g h u).1]

end
end EpsNets3D.Transversals.Parametric
