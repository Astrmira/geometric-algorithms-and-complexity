module

public import EpsNetsAnalysis.Transversals.Oct16.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

/-- 使用原八进制的尺度，匹配块和不匹配块之间留出固定的平方间距。 -/
theorem range_score {a x : ℕ} (m : i ≤ k) (p : x < 2^k) (q : a*2^i < 2^k) :
    let d := digits k x - digits k (a*2^i)
    (x/2^i = a → 49*d^2 < (radix i)^2) ∧
    (x/2^i ≠ a → 36*(radix i)^2 < 49*d^2) := by
  dsimp only
  constructor
  · intro e
    obtain ⟨h,j⟩ := within (B:=8) (by decide) m e
    norm_num at j
    unfold digits radix
    have w := pow_lt_pow_left₀ j h (by decide : (2:ℕ) ≠ 0)
    linarith only [w]
  intro e
  have j := across (B:=8) (by decide) m p q e
  norm_num at j
  have w := pow_lt_pow_left₀ j (by positivity) (by decide : (2:ℕ) ≠ 0)
  rw [sq_abs] at w
  unfold digits radix
  linarith only [w]

def gain (i k : ℕ) (x u y w : ℝ) :=
  (height k i)^2/4 - factor k i*(x-u)^2-(y-w)^2/2

theorem gain_test (r : Dyadic16.Piece k true) (z : Square k) :
    let g := gain r.val.1 k (digits k z.val.1) (col r) (digits k z.val.2) (line r)
    (hit k z.val r.val → 1/5 < g) ∧ (¬hit k z.val r.val → g < -(1/9)) := by
  have m := (mem_labels.mp (full r)).1
  have p := mem_cells.mp z.property
  have q := mem_cells.mp (corner_mem (full r))
  have a := range_score m p.1 q.1
  have b := range_score (Nat.sub_le k r.val.1) p.2 q.2
  have u := factor_pos k r.val.1
  have v := factor_eq m
  have t := one_le_pow₀ (height_one k r.val.1) (n:=2)
  unfold height at v t
  simp only [gain,col,line,corner,height]
  constructor
  · rintro ⟨e,f⟩
    linarith only [mul_lt_mul_of_pos_left (a.1 e) u,b.1 f,v,t]
  intro n
  by_cases e : z.val.1 / 2^r.val.1 = 2*r.val.2.1
  · have g := b.2 (fun f => n ⟨e,f⟩)
    have l := mul_nonneg u.le (sq_nonneg (digits k z.val.1-col r))
    simp only [col,corner] at l
    linarith only [g,l,t]
  have l := sq_nonneg (digits k z.val.2-line r)
  simp only [line,corner] at l
  linarith only [mul_lt_mul_of_pos_left (a.2 e) u,l,t,v]

theorem fourth_error (p : 8 ≤ R) (y₀ : |y| ≤ R) (w₀ : |w| ≤ R) :
    (tiny R)^2 * (y^2*w^2/4) ≤ 1/16 := by
  have b := twice p ((((one_budget y₀).pow 2).mul ((one_budget w₀).pow 2)).div
    (by norm_num : (1:ℝ)≤4)) (by decide)
  refine (le_abs_self _).trans (b.trans ?_)
  exact one_div_le_one_div_of_le (by norm_num) (by nlinarith [pow_le_pow_left₀ (by norm_num) p 4])

theorem different_bent (p : 8 ≤ R) (a : |x| ≤ R) (l : |y| ≤ R)
    {e f : Dir} (h : e≠f) :
    dot (bent e (tiny R*x)) (bent f (tiny R*y)) ≤ 4/5 := by
  have h' := close_dot p (by simp;linarith) (close_bent p a e) (fun j => (norm_dir e j).1)
    (close_bent p l f) (fun j => (norm_dir f j).1)
  linarith only [gram_diff e f h,(abs_le.mp h').2]

theorem recover (p : 8 ≤ R) (a : |x| ≤ R) (l : |y| ≤ R)
    {e f : Dir} (h : bent e (tiny R*x)=bent f (tiny R*y)) : e=f ∧ x=y := by
  have r : e=f := by
    by_contra n
    have c := different_bent p a l n
    rw [h,square] at c
    nlinarith [sq_nonneg ((tiny R*y)^2)]
  subst f
  have c := congrArg (fun z => dot (rot e) z) h
  rw [reading,reading] at c
  exact ⟨rfl,mul_left_cancel₀ (tiny_pos p).ne' c⟩

end
end EpsNets3D.Transversals.Oct16
