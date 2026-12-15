module

public import Mathlib.Analysis.SpecialFunctions.Sqrt
public import Mathlib.Analysis.SpecialFunctions.ExpDeriv
public import Mathlib.Analysis.Calculus.Deriv.Pow
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Analysis.Calculus.Deriv.Inv

@[expose] public section

namespace EpsNets3D.Transversals.Curvature
noncomputable section
open scoped Classical
open Finset Real

variable {u v x y s t a b l m z : ℝ}

def line (a b x : ℝ) := a*x+b

def prod (a b x y z : ℝ) := line a b x * line a b y * line a b z

theorem eq_of_coord {p q d : ℝ} (h : a ≠ d)
    (t : p * (line a b x - line d m x) +
      q * (line a b y - line d m y) + l * (line a b z - line d m z) = 0)
    (g : 0 < p + q + l) :
    -(b-m)/(a-d) = (p*x + q*y + l*z)/(p+q+l) := by
  rw [div_eq_div_iff (sub_ne_zero.mpr h) g.ne']
  unfold line at t
  linarith

/-- 三条弦的乘积相等，直接展开差得到割线的正权重，无须引入中值点。 -/
theorem chord {d : ℝ} (h : a ≠ d) (e : prod a b x y z = prod d m x y z)
    (w : 0 < line a b y) (v : 0 < line a b z)
    (r : 0 < line d m x) (s : 0 < line d m y) :
    -(b-m)/(a-d) =
      (line a b y * line a b z * x + line d m x * line a b z * y +
       line d m x * line d m y * z) /
      (line a b y * line a b z + line d m x * line a b z + line d m x * line d m y) := by
  apply eq_of_coord h
  · unfold prod at e
    linarith
  positivity

theorem shares {p q d M : ℝ} (h : 0 < l) (k : l ≤ p) (u : p ≤ M)
    (i : l ≤ q) (j : q ≤ M) (a : l ≤ d) (b : d ≤ M) :
    l/(3*M) ≤ p/(p+q+d) ∧
    p/(p+q+d)+q/(p+q+d)+d/(p+q+d)=1 := by
  have g : 0 < p+q+d := by linarith
  have h' : 0 < M := by linarith
  constructor
  · rw [div_le_div_iff₀ (by positivity) g]
    exact mul_le_mul k (by linarith) g.le (h.le.trans k)
  rw [←add_div,←add_div,div_self g.ne']

theorem inside {p q d : ℝ} (s : 0 < p) (t : 0 < q) (a : 0 < d)
    (i : x < y) (j : y < z) :
    x < (p*x+q*y+d*z)/(p+q+d) ∧ (p*x+q*y+d*z)/(p+q+d) < z := by
  have g : 0 < p+q+d := by positivity
  rw [lt_div_iff₀ g,div_lt_iff₀ g]
  constructor <;> nlinarith [mul_lt_mul_of_pos_left i t,mul_lt_mul_of_pos_left j t,
    mul_lt_mul_of_pos_left (i.trans j) a,mul_lt_mul_of_pos_left (i.trans j) s]

end
end EpsNets3D.Transversals.Curvature
