module

public import EpsNetsAnalysis.Transversals.Radicals.Tower
public import Mathlib.LinearAlgebra.Matrix.NonsingularInverse
public import Mathlib.LinearAlgebra.Matrix.Determinant.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Radicals
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {K L : Subfield ℝ} {x y c r : ℝ}


open Matrix
variable [Fintype I] [Fintype J] [DecidableEq J]
  {M : Matrix J J ℝ} {a b : J → ℝ} {u : I → ℝ} {f : J → I} {j : J}

theorem det_mem (e : ∀ i k,M i k ∈ L) : M.det ∈ L := by
  rw [det_apply]
  refine L.sum_mem fun σ _ => ?_
  rw [Units.smul_def,zsmul_eq_mul]
  exact L.mul_mem (L.intCast_mem _) (L.prod_mem fun _ _ => e _ _)

theorem replace_det (d : M.det=0) (e : r ∉ L) (m : ∀ i,i ≠ j → ∀ k,M i k ∈ L)
    (p : ∀ k,a k ∈ L) (q : ∀ k,b k ∈ L) (g : M j=a+r • b) :
    (M.updateRow j a).det=0 ∧ (M.updateRow j b).det=0 := by
  have h (v : J → ℝ) (z : ∀ k,v k ∈ L) : (M.updateRow j v).det ∈ L := by
    apply det_mem
    intro i k
    by_cases y : i=j
    · rw [y,updateRow_self]
      exact z k
    rw [updateRow_ne y]
    exact m i y k
  apply linear e (h a p) (h b q)
  rw [mul_comm _ r,← det_updateRow_smul,← det_updateRow_add,← g]
  simpa using d

def stage (a b : J → J → ℝ) (r : J → ℝ) (pick : J → Bool) (S : Finset J) :
    Matrix J J ℝ :=
  Matrix.of fun j => if j ∈ S then (if pick j then b j else a j) else a j+r j • b j

variable {A B : J → J → ℝ}

theorem exchange (h : Free K u univ) (d : Function.Injective f)
    (a : ∀ i j,A i j ∈ K) (b : ∀ i j,B i j ∈ K)
    (z : (Matrix.of fun i => A i+u (f i) • B i).det=0) (pick : J → Bool)
    (S : Finset J) : (stage A B (u ∘ f) pick S).det=0 := by
  induction S using Finset.induction_on with
  | empty => simpa [stage] using z
  | insert j S m ih =>
    let N := stage A B (u ∘ f) pick S
    obtain ⟨L,l,e,t⟩ := h.exclusion (mem_univ (f j))
    have g : N j=A j+u (f j) • B j := by funext k;simp [N,stage,m]
    have v : ∀ i,i ≠ j → ∀ k,N i k ∈ L := by
      intro i w k
      have s := t (f i) (mem_univ _) (d.ne w)
      by_cases o : i ∈ S
      · cases y : pick i
        · simpa [N,stage,o,y] using l (a i k)
        · simpa [N,stage,o,y] using l (b i k)
      simpa [N,stage,o] using L.add_mem (l (a i k)) (L.mul_mem s (l (b i k)))
    obtain ⟨x,y⟩ := replace_det ih e v (fun k => l (a j k)) (fun k => l (b j k)) g
    have eq : stage A B (u ∘ f) pick (insert j S) =
        N.updateRow j (if pick j then B j else A j) := by
      ext i k
      by_cases w : i=j
      · simp [w,stage]
      rw [updateRow_ne w]
      simp [N,stage,w]
    rw [eq]
    split
    · exact y
    exact x

/-- 对每行独立地选择常数部分或根式系数。一个混合行列式非零即可。 -/
theorem nonsingular (h : Free K u univ) (d : Function.Injective f)
    (a : ∀ i j,A i j ∈ K) (b : ∀ i j,B i j ∈ K)
    (pick : J → Bool)
    (g : (Matrix.of fun j => if pick j then B j else A j).det ≠ 0) :
    (Matrix.of fun i => A i+u (f i) • B i).det ≠ 0 := by
  intro z
  exact g (by simpa [stage] using exchange h d a b z pick univ)

end
end EpsNets3D.Transversals.Radicals
