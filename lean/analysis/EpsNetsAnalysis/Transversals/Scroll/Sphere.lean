module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset

structure Lift where
  w : ℝ
  H : ℝ
  B : ℝ
  C : ℝ
  D : ℝ

def model (t y : ℝ) : Lift :=
  let q := t^2+y^2+(-t*y)^2
  ⟨1+q,-2*t*y,2*y,1-q,2*t⟩

def F (p : Lift) := (p.w+p.C)*p.H+p.D*p.B
def G (p : Lift) := p.D*p.H+(p.w-p.C)*p.B

def sphere (p : Lift) : Prop :=
  0 < p.w ∧ p.H^2+p.B^2+p.C^2+p.D^2 = p.w^2

def pole : Lift := ⟨1,-1,0,0,0⟩

theorem exact_model (t y : ℝ) :
    sphere (model t y) ∧ F (model t y) = 0 ∧ G (model t y) = 4*y^3*(1+t^2) := by
  unfold sphere F G model
  dsimp only
  exact ⟨⟨by positivity, by ring⟩,by ring,by ring⟩

-- 齐次球面上最小特征值的下界，乘开后为一个平方。
theorem adjugate_norm (p : Lift) (hp : sphere p) :
    (p.H^2+p.B^2)^3 =
    (p.w*F p-p.C*F p-p.D*G p)^2 + (p.w*G p+p.C*G p-p.D*F p)^2 := by
  have h : p.w^2-p.C^2-p.D^2 = p.H^2+p.B^2 := by linarith only [hp.2]
  have hx : p.w*F p-p.C*F p-p.D*G p = (p.H^2+p.B^2)*p.H := by
    rw [← h]
    unfold F G
    ring
  have hy : p.w*G p+p.C*G p-p.D*F p = (p.H^2+p.B^2)*p.B := by
    rw [← h]
    unfold F G
    ring
  rw [hx,hy]
  ring

theorem cubic_control (p : Lift) (hp : sphere p) :
    (p.H^2+p.B^2)^3 ≤ 4*p.w^2*((F p)^2+(G p)^2) := by
  let U := p.w*F p
  let V := p.w*G p
  let A := p.C*F p+p.D*G p
  let B := p.D*F p-p.C*G p
  have h : A^2+B^2 ≤ U^2+V^2 := by
    have hb : p.C^2+p.D^2 ≤ p.w^2 := by linarith [hp.2,sq_nonneg p.H,sq_nonneg p.B]
    unfold A B U V
    linarith only [mul_le_mul_of_nonneg_right hb (add_nonneg (sq_nonneg (F p)) (sq_nonneg (G p)))]
  rw [adjugate_norm p hp]
  have hu := sq_nonneg (U+A)
  have hv := sq_nonneg (V+B)
  unfold U A at hu
  unfold V B at hv
  unfold U A V B at h
  linarith only [hu,hv,h]

theorem curve_equation (a c Q u b : ℝ) :
    let t := -u-a*b
    let h := u*b
    let L := t^2+Q*b^2
    h+t*b+a*b^2 = 0 ∧ t*h+L*b+c*b^2 = b^2*((u*a+c)+(Q+a^2)*b) := by
  dsimp only
  constructor <;> ring

theorem curve_error (a c Q u b : ℝ) (hp : 0 < Q) :
    let t := -u-a*b
    let h := u*b
    let L := t^2+Q*b^2
    |t*h+L*b+c*b^2| = b^2*(Q+a^2)* |b-(-(u*a+c)/(Q+a^2))| := by
  dsimp only
  have hh : 0 < Q+a^2 := by positivity
  rw [(curve_equation a c Q u b).2,show u*a+c+(Q+a^2)*b =
    (Q+a^2)*(b-(-(u*a+c)/(Q+a^2))) by field_simp; ring]
  rw [abs_mul,abs_mul,abs_of_nonneg (sq_nonneg b),abs_of_pos hh,mul_assoc]

end
end EpsNets3D.Transversals.Scroll
