module

public import EpsNetsAnalysis.Transversals.TimeGrid.Steep

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


def Retained (n B a : ℕ) (M K W δ z : ℝ) (f : I → ℕ) (R : I → ℕ → ℕ → ℝ) (x : I) :=
  a ≤ f x ∧ f x ≤ a+n*B ∧ ¬lost M W z f R x ∧
    Stable n B a M K δ (R x) ∧ Steep n B a M K (R x)

theorem Marks.near (g : Marks R f A D K W z) (c : Step n B M K W δ)
    (l : x ∈ A) (r : y ∈ A)
    (p : Retained n B a M K W δ z f R x) (q : Retained n B a M K W δ z f R y)
    (b : 128*((n*B:ℕ):ℝ) < M*((f y:ℝ)-f x)) :
    |line (first M K (R x)) a (n*B)-line (second M K (R y)) a (n*B)| ≤ 1/M/4 := by
  have t : (0:ℝ) < (f y:ℝ)-f x :=
    pos_of_mul_pos_right (lt_of_le_of_lt (by positivity) b) (by linarith [c.cap])
  have u : f x ≤ f y := Nat.cast_le.mp (sub_pos.mp t).le
  exact c.close b (g.cross c l r u p.1 q.2.1 p.2.2.1 q.2.2.1 p.2.2.2.1 q.2.2.2.1)

/-- 同一父段只需首尾两个短窗。若存在相距很远的三个时刻，
    三次共同前段比较会迫使中间时刻的两种斜率接近。 -/
theorem Marks.cluster (g : Marks R f A D K W z) (c : Step n B M K W δ)
    {j : I} (l : x ∈ A) (q : j ∈ A) (r : y ∈ A)
    (lx : Retained n B a M K W δ z f R x)
    (mid : Retained n B a M K W δ z f R j)
    (ry : Retained n B a M K W δ z f R y) :
    M*((f j:ℝ)-f x) ≤ 128*((n*B:ℕ):ℝ) ∨
      M*((f y:ℝ)-f j) ≤ 128*((n*B:ℕ):ℝ) := by
  by_contra! h
  have d : (0:ℝ) ≤ 128*((n*B:ℕ):ℝ) := by positivity
  have p := abs_le.mp (g.near c l q lx mid h.1)
  have t := abs_le.mp (g.near c q r mid ry h.2)
  have u := abs_le.mp (g.near c l r lx ry (by linarith only [d,h]))
  have w : 0 ≤ 1/M := one_div_nonneg.mpr (by linarith [c.cap])
  exact (not_le.mpr mid.2.2.2.2) (abs_le.mpr
    ⟨by linarith only [p,t,u,w],by linarith only [p,t,u,w]⟩)

end
end EpsNets3D.Transversals.TimeGrid
