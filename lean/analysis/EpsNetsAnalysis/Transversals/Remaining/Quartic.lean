module

public import EpsNetsAnalysis.Transversals.Remaining.ColorTests

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {n k : ℕ} {u x y : Fin n} {g : Input n k}

def feature (c u : ℤ) : Vec (Fin 9) := ![1,c,c^2,c^3,c^4,u,u^2,u^3,u^4]

def shade (a : ℤ) : Vec (Fin 9) := ![1-a^2,2*a,-1,0,0,0,0,0,0]

def quartic (x y : ℤ) := x^2*y^2
def first (x y : ℤ) := -2*x*y*(x+y)
def second (x y : ℤ) := x^2+4*x*y+y^2
def third (x y : ℤ) := -2*(x+y)

def forbid (m a b x y : ℤ) : Vec (Fin 9) :=
  ![quartic x y - m*quartic a b, -m*first a b, -m*second a b,
    -m*third a b,-m,first x y,second x y,third x y,1]

theorem shade_eq (a c u : ℤ) :
    innerZ (feature c u) (shade a) = 1-(c-a)^2 := by
  simp [innerZ,Fin.sum_univ_succ,feature,shade]
  ring

theorem forbid_eq (m a b x y c u : ℤ) :
    innerZ (feature c u) (forbid m a b x y) =
      (u-x)^2*(u-y)^2-m*(c-a)^2*(c-b)^2 := by
  simp [innerZ,Fin.sum_univ_succ,feature,forbid,quartic,first,second,third]
  ring

def num (i : Fin n) : ℤ := i.val
theorem num_ne {i j : Fin n} (a : i ≠ j) : num i ≠ num j :=
  fun t => a (Fin.ext (by unfold num at t;exact_mod_cast t : i.val = j.val))

def Input.point (g : Input n k) (u : Fin n) := feature (num (g.color u)) (num u)

theorem Input.positive (g : Input n k) (u : Fin n) (i : Fin 9) : 0 ≤ g.point u i := by
  fin_cases i <;> simp [point,feature,num]

theorem Input.cross_positive (g : Input n k) (u v : Fin n) :
    0 ≤ innerZ (g.point u) (g.point v) :=
  sum_nonneg fun _ _ => mul_nonneg (g.positive _ _) (g.positive _ _)

theorem square_gap (n : u ≠ x) : 1 ≤ (num u-num x)^2 := by
  have r := sq_pos_of_ne_zero (sub_ne_zero.mpr (num_ne n))
  omega

theorem square_cap (u x : Fin n) : (num u - num x)^2 ≤ (n:ℤ)^2 := by
  have q : -(n:ℤ) ≤ num u - num x := by unfold num;omega
  have t : num u - num x ≤ (n:ℤ) := by unfold num;omega
  nlinarith

theorem forbidden_sign (c a b : Fin k) (u x y : Fin n) :
    0 < (num u-num x)^2*(num u-num y)^2-((n:ℤ)^4+1)*(num c-num a)^2*(num c-num b)^2 ↔
    (c=a ∨ c=b) ∧ u ≠ x ∧ u ≠ y := by
  have p : 0 < (num u-num x)^2*(num u-num y)^2 ↔ u ≠ x ∧ u ≠ y := by
    constructor
    · intro t
      exact ⟨fun l => by simp [l] at t,fun l => by simp [l] at t⟩
    rintro ⟨q,w⟩
    exact lt_of_lt_of_le (by decide : (0:ℤ) < 1*1)
      (mul_le_mul (square_gap q) (square_gap w) (by decide) (_root_.sq_nonneg _))
  by_cases h : c=a ∨ c=b
  · rcases h with rfl|rfl <;> simp [p]
  rw [iff_false_intro h, false_and,iff_false,not_lt,sub_nonpos]
  have e : (num u-num x)^2*(num u-num y)^2 ≤ (n:ℤ)^4 := by
    rw [show (n:ℤ)^4=(n:ℤ)^2*n^2 by ring]
    exact mul_le_mul (square_cap u x) (square_cap u y) (_root_.sq_nonneg _) (_root_.sq_nonneg _)
  have m : 1 ≤ (num c-num a)^2*(num c-num b)^2 := by
    obtain ⟨q,w⟩ := not_or.mp h
    exact one_le_mul_of_one_le_of_one_le (square_gap q) (square_gap w)
  rw [mul_assoc]
  exact e.trans ((show (n:ℤ)^4 ≤ (n:ℤ)^4+1 by omega).trans
    (le_mul_of_one_le_right (by positivity) m))

end
end EpsNets3D.Transversals.Parametric
