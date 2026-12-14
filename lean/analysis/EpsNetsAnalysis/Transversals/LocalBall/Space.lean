module

public import EpsNetsAnalysis.Transversals.LocalBall.Param
public import Mathlib.Analysis.InnerProductSpace.PiL2
public import Mathlib.Analysis.InnerProductSpace.Projection.Reflection

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

abbrev Space := EuclideanSpace ℝ (Fin 4)

def vec (a b c d : ℝ) : Space := !₂[a,b,c,d]

theorem dist_vec (a b c d e f g i : ℝ) :
    dist (vec a b c d) (vec e f g i) ^ 2 =
      (a-e)^2+(b-f)^2+(c-g)^2+(d-i)^2 := by
  simp [EuclideanSpace.dist_sq_eq, Fin.sum_univ_four,vec,Real.dist_eq]

theorem dist_four {a b c d e f g i r : ℝ} (ha : |a-e| ≤ r/2)
    (hb : |b-f| ≤ r/2) (hc : |c-g| ≤ r/2) (hd : |d-i| ≤ r/2) :
    dist (vec a b c d) (vec e f g i) ≤ r := by
  have h := abs_nonneg (a-e)
  have h0 : 0 ≤ r := by linarith
  apply le_of_sq_le_sq _ h0
  rw [dist_vec]
  linarith [within ha,within hb,within hc,within hd]

def pole := vec 0 0 0 (-1)

theorem vec_zero : vec 0 0 0 0 = 0 := by
  ext i
  fin_cases i <;> rfl

theorem norm_pole : ‖pole‖ = 1 := by
  rw [←dist_zero_right,←vec_zero]
  have e := dist_vec 0 0 0 (-1) 0 0 0 0
  unfold pole
  nlinarith [dist_nonneg (x := vec 0 0 0 (-1)) (y := vec 0 0 0 0)]

theorem rotate (v : Space) (h : ‖v‖ = 1) :
    ∃ f : Space ≃ₗᵢ[ℝ] Space, f pole = v :=
  ⟨_,Submodule.reflection_sub (norm_pole.trans h.symm)⟩

end
end EpsNets3D.Transversals.LocalBall
