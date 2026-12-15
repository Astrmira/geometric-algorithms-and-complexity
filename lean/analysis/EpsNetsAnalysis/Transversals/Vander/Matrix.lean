module

public import EpsNetsAnalysis.Transversals.CurveOrder.Tree
public import Mathlib.LinearAlgebra.Vandermonde
public import Mathlib.LinearAlgebra.Matrix.NonsingularInverse

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open scoped Matrix

def node (b : ℕ) (i : Fin (b+1)) := (i.val:ℝ)/(b+1)

theorem inject (b : ℕ) : Function.Injective (node b) := by
  intro i j e
  apply Fin.ext
  exact_mod_cast (div_left_inj₀ (by positivity : (b:ℝ)+1 ≠ 0)).mp e

theorem segment (b : ℕ) (i : Fin (b+1)) : node b i ∈ Set.Icc (0:ℝ) 1 := by
  unfold node
  exact ⟨by positivity,(div_le_one (by positivity)).mpr
    (by exact_mod_cast i.isLt.le)⟩

def table (b : ℕ) := (Matrix.vandermonde (node b))⁻¹

theorem undo (b : ℕ) : table b * Matrix.vandermonde (node b)=1 :=
  Matrix.nonsing_inv_mul _ (isUnit_iff_ne_zero.mpr
    (Matrix.det_vandermonde_ne_zero_iff.mpr (inject b)))

theorem expansion (h : P.natDegree ≤ b) (t : ℝ) :
    P.eval t=∑ i : Fin (b+1),P.coeff i.val*t^i.val := by
  rw [eval_eq_sum_range,Fin.sum_univ_eq_sum_range (fun i => P.coeff i*t^i)]
  apply sum_subset (range_mono (Nat.succ_le_succ h))
  intro j _ y
  rw [coeff_eq_zero_of_natDegree_lt (by simp at y;omega),zero_mul]

theorem recover (h : P.natDegree ≤ b) (t : ℝ) (i : Fin (b+1)) :
    P.coeff i.val*t^i.val=∑ j : Fin (b+1),table b i j*P.eval (t*node b j) := by
  let v := fun i : Fin (b+1) => P.coeff i.val*t^i.val
  have r : (fun j => P.eval (t*node b j))=Matrix.vandermonde (node b) *ᵥ v := by
    funext j
    rw [expansion h]
    apply sum_congr rfl
    intro k _
    rw [mul_pow]
    change _ = (node b j)^k.val*(P.coeff k.val*t^k.val)
    ring
  change v i = (table b *ᵥ (fun j => P.eval (t*node b j))) i
  rw [r,Matrix.mulVec_mulVec,undo,Matrix.one_mulVec]

end
end EpsNets3D.Transversals.Vander
