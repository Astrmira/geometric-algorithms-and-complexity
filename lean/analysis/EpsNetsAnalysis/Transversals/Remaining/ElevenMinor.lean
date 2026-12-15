module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenFace

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

open Matrix

def row (v : I → Space 4) (i : I) : Fin 5 → ℝ := Fin.cons 1 (fun j : Fin 4 => v i j)
def coeff (a : Plane) : Fin 5 → ℝ := Fin.cons a.2 (fun j : Fin 4 => a.1 j)
def basisRows (v : I → Space 4) (u : Fin 5 → I) : Matrix (Fin 5) (Fin 5) ℝ :=
  Matrix.of (fun k => row v (u k))

def br (v : I → Space 4) (i j k l m : I) :=
  (basisRows v ![i,j,k,l,m]).det

omit [Fintype I] in
theorem row_eval (v : I → Space 4) (i : I) (a : Plane) :
    row v i ⬝ᵥ coeff a = val v a i := by
  change Matrix.vecCons (1:ℝ) (fun j : Fin 4 => v i j) ⬝ᵥ
    Matrix.vecCons a.2 (fun j : Fin 4 => a.1 j) = _
  rw [Matrix.cons_dotProduct_cons,one_mul]
  simp [val,eval,EuclideanSpace.inner_eq_star_dotProduct,dotProduct,add_comm]


theorem Hull.det_ne (g : Hull v) {u : Fin 5 → I} (h : Function.Injective u) :
    (basisRows v u).det ≠ 0 := by
  have onto : Function.Surjective (basisRows v u).mulVec := by
    intro b
    obtain ⟨a,ha⟩ := g.interp (S:=univ.image u) (by
      exact Finset.card_image_le.trans (by simp)) (Function.extend u b 0)
    refine ⟨coeff a,funext fun j => ?_⟩
    change row v (u j) ⬝ᵥ coeff a = b j
    rw [row_eval,ha _ (mem_image_of_mem _ (mem_univ j)),h.extend_apply]
  exact ((isUnit_iff_isUnit_det _).mp (mulVec_surjective_iff_isUnit.mp onto)).ne_zero

omit [Fintype I] in
theorem rows_set (i j k l m : I) :
    univ.image (![i,j,k,l,m] : Fin 5 → I) = {i,j,k,l,m} := by
  ext t
  simp [Fin.exists_fin_succ,eq_comm]

theorem Hull.br_ne (g : Hull v) {i j k l m : I}
    (h : ({i,j,k,l,m} : Finset I).card = 5) : br v i j k l m ≠ 0 := by
  apply g.det_ne
  have eq : (univ.image (![i,j,k,l,m] : Fin 5 → I)).card = (univ : Finset (Fin 5)).card := by
    rw [rows_set,h];simp
  exact Set.injOn_univ.mp (by simpa using Finset.card_image_iff.mp eq)

omit [Fintype I] in
theorem swapB (v : I → Space 4) (u : Fin 5 → I) {i j : Fin 5} (ne : i ≠ j) :
    ((basisRows v u).submatrix (Equiv.swap i j) id).det = -(basisRows v u).det := by
  rw [det_permute,Equiv.Perm.sign_swap ne]
  simp

omit [Fintype I] in
theorem br_swap0 (v : I → Space 4) (i j k l m : I) :
    br v j i k l m = -br v i j k l m := by
  unfold br
  rw [← swapB v _ (i:=0) (j:=1) (by decide)]
  congr 1
  ext t r
  fin_cases t <;> rfl

omit [Fintype I] in
theorem br_swap1 (v : I → Space 4) (i j k l m : I) :
    br v i k j l m = -br v i j k l m := by
  unfold br
  rw [← swapB v _ (i:=1) (j:=2) (by decide)]
  congr 1
  ext t r
  fin_cases t <;> rfl

omit [Fintype I] in
theorem br_swap2 (v : I → Space 4) (i j k l m : I) :
    br v i j l k m = -br v i j k l m := by
  unfold br
  rw [← swapB v _ (i:=2) (j:=3) (by decide)]
  congr 1
  ext t r
  fin_cases t <;> rfl

omit [Fintype I] in
theorem br_swap3 (v : I → Space 4) (i j k l m : I) :
    br v i j k m l = -br v i j k l m := by
  unfold br
  rw [← swapB v _ (i:=3) (j:=4) (by decide)]
  congr 1
  ext t r
  fin_cases t <;> rfl

end
end EpsNets3D.Transversals.Eleven
