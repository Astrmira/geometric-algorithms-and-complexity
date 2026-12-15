module

public import EpsNetsAnalysis.Transversals.Oct16.Scale
public import EpsNetsAnalysis.Transversals.Oct16.Charge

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

abbrev Axis (b : ℕ) := Fin 3 ⊕ (Fin b × Fin 2)

def head (t V F u : ℝ) : Fin 3 → ℝ :=
  ![-1+t^2*(V^2/4-F*u^2),2*t^2*F*u,-t^2*F]

def label (i : Row b k) : Axis b → ℝ :=
  let t := tiny (big b k)
  let j := i.2.2.val.1
  pair (head t (height k j) (factor k j) (col i.2.2))
    (singleBlock i.1 (t • bent i.2.1 (t*line i.2.2)))

def ask (a : Data b k) : Axis b → ℝ :=
  let t := tiny (big b k)
  pair ![t,t*dx a,t*(dx a)^2] (fun i => bent (word a i.1) (t*dy a i.1) i.2)

def pole (b : ℕ) : Axis b → ℝ := pair ![-1,0,0] 0

def direct (f : Word b) : Axis b → ℝ := pair 0 (fun i => unit (f i.1) i.2)

theorem dimension (b : ℕ) : Fintype.card (Axis b) = 2*b+3 := by simp [Axis];omega

theorem short_dim (h : 1 ≤ b) (g : 1 ≤ k) :
    (Fintype.card (Axis b):ℝ) ≤ big b k := by
  have v : (8:ℝ) ≤ radix k := le_self_pow₀ (by norm_num) (by omega)
  have a : (1:ℝ) ≤ b := by exact_mod_cast h
  rw [dimension,big]
  push_cast
  nlinarith

theorem pole_size (j : Axis b) : |pole b j| ≤ 1 := by
  rcases j with j|i
  · fin_cases j <;> simp [pole,pair]
  simp [pole,pair]

theorem direct_size (f : Word b) (j : Axis b) : |direct f j| ≤ 1 := by
  rcases j with j|i
  · simp [direct,pair]
  exact (norm_dir _ _).1

theorem pole_dot (b : ℕ) : dot (pole b) (pole b) = 1 := by
  rw [pole,dot_pair,zero_left]
  simp [dot,Fin.sum_univ_three]

theorem direct_dot (f g : Word b) : dot (direct f) (direct g) = alignment f g := by
  rw [direct,direct,dot_pair,zero_left,zero_add,dot,Fintype.sum_prod_type]
  rfl

theorem direct_self (f : Word b) : dot (direct f) (direct f) = b := by
  rw [direct_dot]
  simp [alignment,gram_self]

theorem near_head (p : 8 ≤ R) (a : |V| ≤ R) (c : Embedding16.budget R 4 F)
    (d : |u| ≤ R) (j : Fin 3) : close R (head (tiny R) V F u j) (![-1,0,0] j) := by
  have s : 2 ≤ R := by linarith
  have z := (((one_budget a).pow 2).div (by norm_num : (1:ℝ)≤4)).sub (c.mul ((one_budget d).pow 2)) s
  fin_cases j <;> simp [head,close]
  · simpa using twice p z (by decide)
  · have l := twice p (((two_budget s).mul c).mul (one_budget d)) (by decide)
    rw [show tiny R^2*(2*F*u)=2*tiny R^2*F*u by ring] at l
    simpa using l
  simpa [abs_mul] using twice p c (by decide)

theorem near_label (h : 1 ≤ b) (p : 1 ≤ k) (i : Row b k) (j : Axis b) :
    close (big b k) (label i j) (pole b j) := by
  have g := big_enough h p
  rcases j with a|⟨l,j⟩
  · apply near_head g _ (factor_le h _ _) (digit_abs h _ _) a
    rw [abs_of_pos (height_pos ..)]
    exact height_le h _ _
  simp only [label,pair,Sum.elim_inr,singleBlock,pole,Pi.zero_apply,close,sub_zero]
  split
  · have d := near_two g (close_bent g (digit_abs h k (corner k i.2.2.val).2) i.2.1 j)
      (norm_dir _ _).1
    exact once g (one_budget (d.trans (by linarith : 2 ≤ big b k))) (by decide)
  rw [abs_zero]
  positivity

theorem near_ask (h : 1 ≤ b) (p : 1 ≤ k) (a : Data b k) (j : Axis b) :
    close (big b k) (ask a j) (direct (word a) j) := by
  have g := big_enough h p
  rcases j with i|⟨i,j⟩
  · have u : Embedding16.budget (big b k) 1 (dx a) := one_budget (digit_abs h _ _)
    fin_cases i <;> simp [ask,direct,pair,close]
    · simpa using once g (unit_budget _) (by decide)
    · simpa [abs_mul] using once g u (by decide)
    simpa [abs_mul] using once g (u.pow 2) (by decide)
  exact close_bent g (digit_abs h k (a.2 i).2) _ _

end
end EpsNets3D.Transversals.Oct16
