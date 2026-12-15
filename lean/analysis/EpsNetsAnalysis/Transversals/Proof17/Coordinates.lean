module

public import EpsNetsAnalysis.Transversals.Proof17.MatrixField

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} {d : ℕ}

def enum (S : Finset A) (n : S.card = d) : Fin d ≃ S :=
  (Fintype.equivFinOfCardEq ((Fintype.card_coe S).trans n)).symm

variable [Fintype A]

theorem columns {S : Finset A} (n : S.card = d) (u : A → Ground d A)
    (w : ∀ x ∉ S, u x = 0) :
    (fun i => ∑ x, generic d A i x * u x) =
    (mat (fun j => some (enum S n j).val)).mulVec (fun j => u (enum S n j).val) := by
  ext i
  rw [← sum_subset (subset_univ S) (fun x _ l => by rw [w x l,mul_zero]),← sum_attach]
  exact Fintype.sum_equiv (enum S n).symm _ _ (fun x => by simp [mat,generic])

omit [Fintype A] in
theorem gen_inj (S : Finset A) (n : S.card = d) :
    Function.Injective (fun j => some (enum S n j).val) :=
  fun _ _ e => (enum S n).injective (Subtype.ext (Option.some.inj e))

theorem generic_free (d : ℕ) : FreeCols (generic d A) := by
  intro S n u w h x
  by_cases y : x ∈ S
  · have a := Matrix.mulVec_injective_iff_isUnit.mpr (mat_unit (gen_inj S n))
    let M := mat (fun j => some (enum S n j).val)
    have k : M.mulVec (fun j => u (enum S n j).val) = M.mulVec 0 := by
      rw [Matrix.mulVec_zero]
      exact (columns n u w).symm.trans (funext h)
    have p : u (enum S n ((enum S n).symm ⟨x,y⟩)).val = 0 :=
      congrFun (a k) ((enum S n).symm ⟨x,y⟩)
    rwa [Equiv.apply_symm_apply] at p
  exact w x y

omit [Fintype A] in
theorem nonzero_coeff {w : Fin d → A} (l : Function.Injective w)
    (u : Fin d → Ground d A)
    (z : (mat (fun i => some (w i))).mulVec u = anchor d A) (j : Fin d) : u j ≠ 0 := by
  intro t
  let f (i : Fin d) : Option A := if i = j then none else some (w i)
  have a : Function.Injective f := by
    intro i k e
    by_cases p : i = j <;> by_cases q : k = j <;> simp [f,p,q,l.eq_iff] at e ⊢
    exact e
  have r : (mat f).mulVec u = (mat f).mulVec (Pi.single j 1) := by
    rw [Matrix.mulVec_single_one]
    ext i
    rw [Matrix.col_apply]
    refine Eq.trans (b:=(mat (fun i => some (w i))).mulVec u i) ?_
      ((congrFun z i).trans (by simp [mat,f,anchor]))
    simp only [Matrix.mulVec,dotProduct]
    refine sum_congr rfl fun k _ => ?_
    by_cases h : k = j
    · rw [h,t,mul_zero,mul_zero]
    simp [mat,f,h]
  have eq := congrFun (Matrix.mulVec_injective_iff_isUnit.mpr (mat_unit a) r) j
  rw [Pi.single_eq_same,t] at eq
  exact zero_ne_one eq

end
end EpsNets3D.Transversals.Records.Stair
