module

public import EpsNetsAnalysis.Transversals.Lattice.Grid
public import EpsNetsAnalysis.Transversals.Hyperbolic.Scale

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


open Nav Hyp

/-- 一个正分母与四个整数分子，分别表示时间坐标及三个空间坐标。 -/
structure Code where
  den : ℤ
  time : ℤ
  x : ℤ
  y : ℤ
  z : ℤ

namespace Code

def vec (a : Code) : ℝ × Space 3 :=
  ((a.time:ℝ)/a.den,WithLp.toLp 2 ![(a.x:ℝ)/a.den,(a.y:ℝ)/a.den,(a.z:ℝ)/a.den])

def dot (a b : Code) : ℤ := a.time*b.time-a.x*b.x-a.y*b.y-a.z*b.z

def Correct (a : Code) := 0 < a.den ∧ 0 < a.time ∧ a.dot a=a.den^2

def Size (a : Code) (R : ℤ) :=
  |a.den| ≤ R ∧ |a.time| ≤ R ∧ |a.x| ≤ R ∧ |a.y| ≤ R ∧ |a.z| ≤ R

theorem form_eval (a b : Code) :
    form a.vec b.vec = (a.dot b : ℝ) / ((a.den:ℝ)*b.den) := by
  rw [form,inner_sum,Fin.sum_univ_succ,Fin.sum_univ_succ,Fin.sum_univ_one]
  simp [vec,dot,div_eq_mul_inv]
  ring

theorem on_surface {a : Code} (h : a.Correct) : Surface a.vec := by
  have p : (0:ℝ) < a.den := by exact_mod_cast h.1
  have q : (0:ℝ) < a.time := by exact_mod_cast h.2.1
  refine ⟨div_pos q p,?_⟩
  rw [← real_inner_self_eq_norm_sq,pow_two,← form,form_eval,h.2.2]
  push_cast
  rw [pow_two,div_self (by positivity)]

theorem rational (a : Code) : RationalForm a.vec := by
  constructor
  · exact ⟨(a.time:ℚ)/a.den,by simp [vec]⟩
  intro i
  fin_cases i
  · exact ⟨(a.x:ℚ)/a.den,by simp [vec]⟩
  · exact ⟨(a.y:ℚ)/a.den,by simp [vec]⟩
  · exact ⟨(a.z:ℚ)/a.den,by simp [vec]⟩

variable {I : Type}

def score (C : I → Code) (i j : I) := form (C i).vec (C j).vec

def tests (C : I → Code) : Table I :=
  fun i j t => decide ((C j).dot (C t)*(C i).den < (C i).dot (C t)*(C j).den)

theorem correct_tests {C : I → Code} (h : ∀ i, (C i).Correct) :
    Exact (score C) (tests C) := by
  intro i j t
  have p : (0:ℝ) < (C i).den := by exact_mod_cast (h i).1
  have q : (0:ℝ) < (C j).den := by exact_mod_cast (h j).1
  have r : (0:ℝ) < (C t).den := by exact_mod_cast (h t).1
  rw [tests,decide_eq_true_eq,score,score,form_eval,form_eval,
    div_lt_div_iff₀ (mul_pos q r) (mul_pos p r),← mul_assoc,← mul_assoc,
    mul_lt_mul_iff_left₀ r]
  exact_mod_cast Iff.rfl

end Code

end
end EpsNets3D.Transversals.GridLift
