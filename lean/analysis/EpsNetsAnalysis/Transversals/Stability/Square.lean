module

public import EpsNetsAnalysis.Transversals.Stability.Determinant

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {A E : Type} [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {L : A → E →ₗ[ℝ] ℝ} {s : A → ℝ}


variable {n : ℕ} {U : Fin n → E}

def square (L : A → E →ₗ[ℝ] ℝ) (U : Fin n → E) (x : Fin n ↪ A) :=
  Matrix.of (fun i j => L (x i) (U j))

omit [FiniteDimensional ℝ E] in
theorem Free.of_det [Fintype A] (b : Module.finrank ℝ E = n) (n₀ : n ≤ Fintype.card A)
    (y : ∀ x : Fin n ↪ A, (square L U x).det ≠ 0) : Free L := by
  intro S h f
  rw [b] at h
  obtain ⟨T,w,_,t⟩ := exists_subsuperset_card_eq (subset_univ S) h (by simpa using n₀)
  let e : Fin n ≃ T := (Fintype.equivFinOfCardEq ((Fintype.card_coe T).trans t)).symm
  let x : Fin n ↪ A := ⟨fun i => (e i).val, fun _ _ p => e.injective (Subtype.ext p)⟩
  let g : A → ℝ := fun i => if m : i ∈ S then f ⟨i,m⟩ else 0
  have z := Matrix.mulVec_surjective_iff_isUnit.mpr
    ((Matrix.isUnit_iff_isUnit_det _).mpr (isUnit_iff_ne_zero.mpr (y x)))
  obtain ⟨a,q⟩ := z (g ∘ x)
  have r (j) : L (x j) (∑ i, a i • U i) = g (x j) := by
    have v := congrFun q j
    rw [map_sum]
    simpa [Matrix.mulVec,dotProduct,square,mul_comm] using v
  refine ⟨∑ i, a i • U i,funext fun i => ?_⟩
  have p : x (e.symm ⟨i,w i.property⟩) = i := congrArg Subtype.val (e.apply_symm_apply _)
  have l := r (e.symm ⟨i,w i.property⟩)
  rw [p] at l
  exact l.trans (by simp [g,i.property])

end
end EpsNets3D.Transversals.Stability
