module

public import EpsNetsAnalysis.Transversals.Proof17.HalfplaneLift

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Peel
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

theorem small_sum (g : General v univ) (b : Selector v) (m : 4 ≤ Fintype.card A) (r : ℕ) :
    ((counts 3 (r+1) (homogenize v) univ).card:ℝ) ≤ ∑ i ∈ range (r+1), facets b id i := by
  let C := counts 3 (r+1) (homogenize v) univ
  let F := fun T : Parts A 3 => T.val ∈ C
  have e : C.card ≤ (univ.filter F).card := by
    have sub : C ⊆ (univ.filter F).image Subtype.val := by
      intro Q q
      exact mem_image.mpr ⟨⟨Q,(mem_filter.mp q).1⟩,mem_filter.mpr ⟨mem_univ _,q⟩,rfl⟩
    exact (card_le_card sub).trans card_image_le
  rw [prefix_layers g]
  refine (Nat.cast_le (α:=ℝ) |>.mpr e).trans ?_
  refine le_trans (le_of_eq (show ((univ.filter F).card:ℝ) = ∑ T, flag (F T) from ?_)) ?_
  · rw [flag_sum];congr 2;ext;simp
  refine sum_le_sum fun T _ => ?_
  by_cases l : F T
  · rw [show flag (F T) = 1 from ite_eq_left l]
    rcases support_site g m b l with h|h
    · exact le_add_of_le_of_nonneg (le_of_eq (ite_eq_left (Nat.le_of_lt_succ h)).symm) (flag_nn _)
    exact le_add_of_nonneg_of_le (flag_nn _) (le_of_eq (ite_eq_left (Nat.le_of_lt_succ h)).symm)
  rw [show flag (F T) = 0 from ite_eq_right l]
  exact add_nonneg (flag_nn _) (flag_nn _)

theorem lower_faces (g : General v univ) (b : Selector v) (m : 5*k < Fintype.card A) :
    2/3*(k:ℝ)^3 - 10*(k:ℝ)^2 ≤ ∑ i ∈ range k, facets b id i := by
  rcases k with _|k
  · norm_num
  exact (space_count (original g) (by rwa [card_univ])).trans (small_sum g b (by omega) _)

end
end EpsNets3D.Transversals.Records.PairDepth
