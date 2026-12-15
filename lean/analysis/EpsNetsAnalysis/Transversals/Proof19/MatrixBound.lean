module

public import EpsNetsAnalysis.Transversals.Proof19.BoundedRows
public import Mathlib.LinearAlgebra.Matrix.Rank

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open CheckRows
variable {D E X H : Type} {f : D → E → ℕ} {t : ℕ}

def optimum_matrix (K : Type*) [Field K] (f : D → E → ℕ) (t : ℕ) : Matrix D E K :=
  fun a b => if f a b = t then 1 else 0

def full_cover (f : D → E → ℕ) (t : ℕ) (U : H → Set D) (V : H → Set E) :=
  ∀ a b, f a b = t ↔ ∃ i, a ∈ U i ∧ b ∈ V i

theorem subrank (K : Type*) [Field K] [Fintype E] [Fintype X]
    (L : X → D) (R : X → E) (h : ∀ i j, f (L i) (R j) = t ↔ i = j) :
    Fintype.card X ≤ (optimum_matrix K f t).rank := by
  have idm : (optimum_matrix K f t).submatrix L R = 1 := by
    ext i j
    simp [Matrix.one_apply, optimum_matrix,h]
  have b := (optimum_matrix K f t).rank_submatrix_le L R
  rwa [idm,Matrix.rank_one] at b

theorem cover_size [Fintype X] [Fintype H] (L : X → D) (R : X → E)
    (h : ∀ i j, f (L i) (R j) = t ↔ i = j)
    (U : H → Set D) (V : H → Set E) (p : full_cover f t U V) :
    Fintype.card X ≤ Fintype.card H := by
  choose c l r using fun i => (p _ _).mp ((h i i).mpr rfl)
  apply Fintype.card_le_of_injective c
  intro i j e
  exact (h i j).mp ((p _ _).mpr ⟨c i,l i,e.symm ▸ r j⟩)

theorem consequences {I : Type} [Fintype I] {ℓ b : ℕ} {F : Maps I ℓ}
    {σ : Rotation (tag F)} {A B : Finset (Node (Clauses I ℓ))}
    (h : RowsAt σ A B b) (K : Type*) [Field K] [Fintype H] :
    let f := score (graph σ) (A:=A) (B:=B)
    let t := 4*Fintype.card (Clauses I ℓ)
    2^b ≤ (optimum_matrix K f t).rank ∧
    ∀ (U : H → Set (Choice A)) (V : H → Set (Choice B)),
      full_cover f t U V → 2^b ≤ Fintype.card H := by
  obtain ⟨r,l,⟨L,R,e⟩,_⟩ := h
  have c : 2^b ≤ Fintype.card (Fin r → Bool) := by
    rw [Fintype.card_fun,Fintype.card_bool,Fintype.card_fin]
    exact Nat.pow_le_pow_right (by decide) l
  exact ⟨c.trans (subrank K L R e),fun U V p => c.trans (cover_size L R e U V p)⟩

end
end EpsNets3D.Transversals.Hard.Limited
