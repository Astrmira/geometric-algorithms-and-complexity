module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenMinor

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

open Matrix
variable (v)
def aug (a : Plane) (u : Fin 6 → I) : Matrix (Fin 6) (Fin 6) ℝ :=
  Matrix.of (fun i => Matrix.vecCons (val v a (u i)) (row v (u i)))

omit [Fintype I] in
theorem aug_zero (a : Plane) (u : Fin 6 → I) : (aug v a u).det = 0 := by
  by_contra ne
  have w : aug v a u *ᵥ (Matrix.vecCons (-1) (coeff a)) = 0 := by
    funext i
    change Matrix.vecCons (val v a (u i)) (row v (u i)) ⬝ᵥ _ = (0:ℝ)
    rw [Matrix.cons_dotProduct_cons,row_eval]
    ring
  have e := congrFun (eq_zero_of_mulVec_eq_zero ne w) 0
  change (-1:ℝ) = 0 at e
  norm_num at e

-- 余子式展开直接对任意仿射分数成立，包括常函数。
omit [Fintype I] in
theorem circuit (p : Plane) (a b c d e f : I) :
    val v p a * br v b c d e f -
    val v p b * br v a c d e f +
    val v p c * br v a b d e f -
    val v p d * br v a b c e f +
    val v p e * br v a b c d f -
    val v p f * br v a b c d e = 0 := by
  let u : Fin 6 → I := ![a,b,c,d,e,f]
  let A := aug v p u
  have e0 : A.det = 0 := aug_zero v p u
  have b0 : (A.submatrix (0 : Fin 6).succAbove Fin.succ).det =
      br v b c d e f := by
    unfold br
    congr 1
  have b1 : (A.submatrix (1 : Fin 6).succAbove Fin.succ).det =
      br v a c d e f := by
    unfold br
    congr 1
    ext i j
    fin_cases i <;> rfl
  have b2 : (A.submatrix (2 : Fin 6).succAbove Fin.succ).det =
      br v a b d e f := by
    unfold br
    congr 1
    ext i j
    fin_cases i <;> rfl
  have b3 : (A.submatrix (3 : Fin 6).succAbove Fin.succ).det =
      br v a b c e f := by
    unfold br
    congr 1
    ext i j
    fin_cases i <;> rfl
  have b4 : (A.submatrix (4 : Fin 6).succAbove Fin.succ).det =
      br v a b c d f := by
    unfold br
    congr 1
    ext i j
    fin_cases i <;> rfl
  have b5 : (A.submatrix (5 : Fin 6).succAbove Fin.succ).det =
      br v a b c d e := by
    unfold br
    congr 1
    ext i j
    fin_cases i <;> rfl
  rw [Matrix.det_succ_column_zero] at e0
  simp only [Fin.sum_univ_succ,Finset.univ_eq_empty,Finset.sum_empty,add_zero] at e0
  change ((-1:ℝ)^0 * val v p a * (A.submatrix (0 : Fin 6).succAbove Fin.succ).det) +
      (((-1:ℝ)^1 * val v p b * (A.submatrix (1 : Fin 6).succAbove Fin.succ).det) +
      (((-1:ℝ)^2 * val v p c * (A.submatrix (2 : Fin 6).succAbove Fin.succ).det) +
      (((-1:ℝ)^3 * val v p d * (A.submatrix (3 : Fin 6).succAbove Fin.succ).det) +
      (((-1:ℝ)^4 * val v p e * (A.submatrix (4 : Fin 6).succAbove Fin.succ).det) +
      (((-1:ℝ)^5 * val v p f * (A.submatrix (5 : Fin 6).succAbove Fin.succ).det)))))) = 0 at e0
  rw [b0,b1,b2,b3,b4,b5] at e0
  linear_combination e0

end
end EpsNets3D.Transversals.Eleven
