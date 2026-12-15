module

public import EpsNetsAnalysis.Transversals.Oct16.Gain
public import EpsNetsAnalysis.Transversals.Oct16.Sites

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

def scale (b k : ℕ) := big b k ^ 40

def query (a : Data b k) := scale b k • ask a

def term (t V F x u : ℝ) (e f : Dir) (y w : ℝ) :=
  t*(dot (bent e (t*w)) (bent f (t*y)) - 1+t^2*(V^2/4-F*(x-u)^2))

theorem expanded (i : Row b k) (a : Data b k) :
    dot (label i) (ask a) = term (tiny (big b k)) (height k i.2.2.val.1)
      (factor k i.2.2.val.1) (dx a) (col i.2.2) i.2.1 (word a i.1) (dy a i.1) (line i.2.2) := by
  simp only [label,ask,dot_pair,single_dot,dot_scale_left,term]
  have j (t V F u x : ℝ) :
      dot (head t V F u) ![t,t*x,t*x^2] = t*(-1+t^2*(V^2/4-F*(x-u)^2)) := by
    simp [head,dot,Fin.sum_univ_three]
    ring
  rw [j]
  ring

theorem matched (t : ℝ) (i k : ℕ) (x u : ℝ) (e : Dir) (y w : ℝ) :
    term t (height k i) (factor k i) x u e e y w =
      t^3 * (gain i k x u y w + t^2 * (y^2*w^2/4)) := by
  rw [term,square,gain]
  ring

theorem split_terms (h : 1 ≤ b) (g : 1 ≤ k) (i : Row b k) (a : Data b k)
    (n : word a i.1 ≠ i.2.1) : dot (label i) (ask a) < 0 := by
  have q := big_enough h g
  have z := different_bent q (digit_abs h k (corner k i.2.2.val).2)
    (digit_abs h k (a.2 i.1).2) n.symm
  have l := height_le h k i.2.2.val.1
  have u := height_pos k i.2.2.val.1
  have c := fourth_error q (show |height k i.2.2.val.1| ≤ big b k by rwa [abs_of_pos u])
    (show |(1:ℝ)| ≤ big b k by rw [abs_one];linarith)
  rw [expanded,term]
  apply mul_neg_of_pos_of_neg (tiny_pos q)
  have t := mul_nonneg (sq_nonneg (tiny (big b k)))
    (mul_nonneg (factor_pos k i.2.2.val.1).le (sq_nonneg (dx a-col i.2.2)))
  unfold line dy
  linarith only [t,z,c]

theorem sign (h : 1 ≤ b) (g : 1 ≤ k) (i : Row b k) (a : Data b k) :
    (takes g i a → tiny (big b k)^3/5 < dot (label i) (ask a)) ∧
    (¬takes g i a → dot (label i) (ask a) < 0) := by
  by_cases n : word a i.1 = i.2.1
  · simp only [takes,n,true_and]
    rw [expanded,n,matched]
    have r := gain_test i.2.2 (cellOf g a i.1)
    have p := big_enough h g
    have q := pow_pos (tiny_pos p) 3
    constructor
    · intro m
      have t : 1/5 < gain i.2.2.val.1 k (dx a) (col i.2.2) (dy a i.1) (line i.2.2) := r.1 m
      have u : 0 ≤ tiny (big b k)^2 * ((dy a i.1)^2*(line i.2.2)^2/4) := by positivity
      rw [div_eq_mul_one_div]
      exact mul_lt_mul_of_pos_left (by linarith only [t,u]) q
    intro m
    have t : gain i.2.2.val.1 k (dx a) (col i.2.2) (dy a i.1) (line i.2.2) < -(1/9) := r.2 m
    apply mul_neg_of_pos_of_neg q
    have u := fourth_error p (y:=dy a i.1) (w:=line i.2.2)
      (digit_abs h _ _) (digit_abs h _ _)
    linarith only [t,u]
  exact ⟨fun t => (n t.1).elim,fun _ => split_terms h g i a n⟩

end
end EpsNets3D.Transversals.Oct16
