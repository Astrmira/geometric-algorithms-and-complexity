module

public import EpsNetsAnalysis.Transversals.Proof17.Coordinates

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} {d : ℕ}

variable [Fintype A]

theorem chart_vector (S : Finset A) (n : S.card = d) :
    ∃ u : A → Ground d A, (∀ x, u x ≠ 0 ↔ x ∈ S) ∧
      ∀ i, (∑ x, generic d A i x * u x) = anchor d A i := by
  let w (j : Fin d) := (enum S n j).val
  have b : Function.Injective w := Subtype.val_injective.comp (enum S n).injective
  obtain ⟨z,l⟩ := Matrix.mulVec_surjective_iff_isUnit.mpr
    (mat_unit (gen_inj S n)) (anchor d A)
  let u (x : A) := if h : x ∈ S then z ((enum S n).symm ⟨x,h⟩) else 0
  have out (x) (h : x ∉ S) : u x = 0 := by simp [u,h]
  have inside : (fun j => u (enum S n j).val) = z := by
    funext j
    simp [u]
  refine ⟨u,fun x => ?_,fun i => ?_⟩
  · refine ⟨fun h => Classical.byContradiction (fun p => h (out x p)),fun h => ?_⟩
    rw [show u x = z ((enum S n).symm ⟨x,h⟩) from dite_eq_left h]
    exact nonzero_coeff b z l _
  have t := columns n u out
  rw [inside,l] at t
  exact congrFun t i

variable {B : Type}

/-- 对有限双向壳分解证明所需的弱 Lefschetz 不等式。
    代数部分采用 Katz 整理的特征二平方根方法，使用标号多重集和逐块坐标。 -/
theorem increasing [DecidableEq A] [Fintype B] (G : Gallery A B d) {k : ℕ} (l : 2*k < d) :
    Fintype.card (G.row k) ≤ Fintype.card (G.row (k+1)) := by
  let _ := frac_two (Option (Fin d)) A
  choose z valid coef using fun i => chart_vector _ (G.size i)
  let c : Chart G (generic d A) := ⟨anchor d A,z,valid,coef⟩
  have q := generic_free (A:=A) d
  obtain ⟨V,h,f⟩ := c.volume q
  exact row_bound q (generic_fresh d) h f l

end
end EpsNets3D.Transversals.Records.Stair
