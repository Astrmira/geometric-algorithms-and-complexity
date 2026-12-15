module

public import EpsNetsAnalysis.Transversals.Slice.Roots

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


/-- 反射坐标后仍保持这个形式，允许截面为空。 -/
structure Curve where
  a : ℝ
  c₀ : ℝ
  c₁ : ℝ
  c₂ : ℝ
  c₄ : ℝ

def Curve.rad (A : Curve) (y : ℝ) := A.c₀ + A.c₁*y + A.c₂*y^2 + A.c₄*y^4

def Curve.hit (A : Curve) (x y : ℝ) := (x-A.a)^2 < A.rad y

def Curve.edge (A : Curve) (y : ℝ) := A.a + √(A.rad y)

def Curve.poly (A : Curve) : ℝ[X] :=
  C A.c₀ + C A.c₁*X + C A.c₂*X^2 + C A.c₄*X^4

variable {A B : Curve}

theorem Curve.eval_poly (A : Curve) (y : ℝ) : eval y A.poly = A.rad y := by
  simp [Curve.poly,Curve.rad]

theorem Curve.degree (A : Curve) : A.poly.natDegree ≤ 4 := by
  unfold Curve.poly
  repeat' first | apply (natDegree_add_le _ _).trans;apply max_le | apply (natDegree_C_mul_le ..).trans
  all_goals simp [natDegree_pow]

theorem Curve.hit_pos (h : A.hit x y) : 0 < A.rad y := (sq_nonneg _).trans_lt h

theorem Curve.iff_dist (p : 0 ≤ A.rad y) : A.hit x y ↔ |x-A.a| < √(A.rad y) := by
  unfold Curve.hit
  rw [←sq_lt_sq₀ (abs_nonneg _) (sqrt_nonneg _),sq_abs,sq_sqrt p]

theorem Curve.dist (h : A.hit x y) : |x-A.a| < √(A.rad y) := (iff_dist (Curve.hit_pos h).le).mp h

theorem Curve.edge_iff (p : A.a-√(A.rad y) < x) (q : 0 ≤ A.rad y) :
    A.hit x y ↔ x < A.edge y := by
  rw [iff_dist q,abs_lt,Curve.edge]
  constructor
  · rintro ⟨_,h⟩; linarith
  intro h; constructor <;> linarith

theorem Curve.near (h : A.hit x y) : x < A.edge y := by
  have v := (abs_lt.mp (Curve.dist h)).2
  unfold Curve.edge; linarith

def flip (e : Bool) (x : ℝ) := if e then -x else x

theorem flip_flip (e : Bool) (x : ℝ) : flip e (flip e x) = x := by cases e <;> simp [flip]

theorem flip_abs (e : Bool) (x : ℝ) : |flip e x| = |x| := by cases e <;> simp [flip]

def Curve.swapY (A : Curve) (e : Bool) := {A with c₁:=flip e A.c₁}

def Curve.swapX (A : Curve) (e : Bool) := {A with a:=flip e A.a}

theorem Curve.rad_swap (A : Curve) (e : Bool) (y : ℝ) :
    (A.swapY e).rad (flip e y) = A.rad y := by
  cases e
  · rfl
  simp only [Curve.rad,Curve.swapY,flip,↓reduceIte]
  ring

theorem Curve.hit_swapY (A : Curve) (e : Bool) (x y : ℝ) :
    (A.swapY e).hit x (flip e y) ↔ A.hit x y := by
  rw [Curve.hit,rad_swap]
  rfl

theorem Curve.hit_swapX (A : Curve) (e : Bool) (x y : ℝ) :
    (A.swapX e).hit (flip e x) y ↔ A.hit x y := by
  cases e
  · rfl
  simp only [Curve.hit,swapX,flip,↓reduceIte]
  rw [show (-x - -A.a)^2=(x-A.a)^2 by ring]
  rfl


end
end EpsNets3D.Transversals.Slice
