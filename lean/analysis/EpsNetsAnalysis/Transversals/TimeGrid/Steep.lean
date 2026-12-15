module

public import EpsNetsAnalysis.Transversals.TimeGrid.Marks
public import EpsNetsAnalysis.Transversals.TimeGrid.Choose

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


/-- 参数只约束父段的长度与局部误差，和样本以及具体查询无关。 -/
structure Step (n B : ℕ) (M K W δ : ℝ) : Prop where
  fan : 0 < n
  len : 0 < B
  cap : 1 ≤ M
  base : 0 ≤ K
  tol : 0 ≤ δ
  slack : K ≤ W
  precision : (4*loss n B M K δ + 6*W)*M^2 ≤ 32*((n*B:ℕ):ℝ)

def first (M K : ℝ) (F : ℕ → ℕ → ℝ) := fall K (slow M F)
def second (M K : ℝ) (F : ℕ → ℕ → ℝ) := rise K (slow M F)

def Stable (n B a : ℕ) (M K δ : ℝ) (F : ℕ → ℕ → ℝ) :=
  Regular (first M K F) (second M K F) a n B δ

def Steep (n B a : ℕ) (M K : ℝ) (F : ℕ → ℕ → ℝ) :=
  1/M < |line (first M K F) a (n*B)-line (second M K F) a (n*B)|

theorem Marks.traces (g : Marks R f A D K W z)
    (l : x ∈ A) (r : y ∈ A) (o : f x ≤ f y) (M : ℝ) :
    first M K (R x) (f x) (f y) - second M K (R y) (f x) (f y) =
      slow M (R x) (f x) (f x)-slow M (R y) (f y) (f y) := by
  unfold first second fall rise
  rw [transport M (f x) (f y) (g.agree x l y r o)]
  ring

theorem Marks.cross (g : Marks R f A D K W z) (c : Step n B M K W δ)
    (l : x ∈ A) (r : y ∈ A) (o : f x ≤ f y)
    (b : a ≤ f x) (t : f y ≤ a+n*B)
    (mx : ¬lost M W z f R x) (my : ¬lost M W z f R y)
    (gx : Stable n B a M K δ (R x)) (gy : Stable n B a M K δ (R y)) :
    |(line (first M K (R x)) a (n*B)-line (second M K (R y)) a (n*B))*
      ((f y:ℝ)-f x)| ≤ 4*loss n B M K δ+6*W := by
  have u : 0 ≤ M := by linarith [c.cap]
  have v := c.base.trans c.slack
  have p := (g.law x l).costs c.cap c.base
  have q := (g.law y r).costs c.cap c.base
  have h : Increment (first M K (R x)) K M := p.1
  have i : Increment (second M K (R y)) K M := q.2
  have j := abs_le.mp (gx.1.approx h c.len c.fan u c.base c.tol b o t)
  have k := abs_le.mp (gy.2.approx i c.len c.fan u c.base c.tol b o t)
  have m := abs_le.mp (g.kept l v mx)
  have n := abs_le.mp (g.kept r v my)
  have e := g.traces l r o M
  exact abs_le.mpr ⟨by linarith only [e,m,n,j,k],by linarith only [e,m,n,j,k]⟩

theorem Step.close {t' : ℝ} (c : Step n B M K W δ)
    (b : 128*((n*B:ℕ):ℝ) < M*t') {q : ℝ}
    (v : |q*t'| ≤ 4*loss n B M K δ+6*W) : |q| ≤ 1/M/4 := by
  have p : 0 < M := by linarith [c.cap]
  have y : 0 < t' := pos_of_mul_pos_right
    (lt_of_le_of_lt (by positivity) b) p.le
  rw [abs_mul,abs_of_pos y] at v
  have r := mul_le_mul_of_nonneg_right v (sq_nonneg M)
  rw [le_div_iff₀ (by norm_num),le_div_iff₀ p]
  apply le_of_mul_le_mul_right _ (mul_pos p y)
  linarith only [r,c.precision,b]

end
end EpsNets3D.Transversals.TimeGrid
