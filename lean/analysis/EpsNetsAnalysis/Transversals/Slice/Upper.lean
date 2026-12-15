module

public import EpsNetsAnalysis.Transversals.Slice.Heavy

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Precision Shallow Real
variable {I J α ρ : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b : ℕ} {t : ℝ} {R : ρ → α → Prop} {f g : I → ℝ} {P : Finset α}


def Cheap (R : ρ → α → Prop) (b : ℕ) (P : Finset α) (t : ℝ) :=
  ∃ V,StrongNetAtLeast R (1/t) P V ∧ (V.card:ℝ) ≤ constant * Precision.scale P.card b t

theorem upper (h : 1 ≤ b) (T : 1 ≤ t) (v : Lifted R 4) (n : P.Nonempty)
    {f g : P → ℝ} (p : ∀ q,∃ A,Regular b A f g ∧ ∀ i : P,R q i.val ↔ A.hit (f i) (g i))
    (a : FewInputs b P ρ) : Cheap R b P t := by
  have u : 0 < t := by linarith
  have c : 1 ≤ constant := by linarith [universal]
  unfold Cheap Precision.scale
  rcases le_total (P.card:ℝ) (t*(1+log (min t b))) with m|m
  · rw [min_eq_left m]
    refine ⟨P,⟨Subset.refl _,fun Q k => ?_⟩,le_mul_of_one_le_left (by positivity) c⟩
    have z : (0:ℝ) < (P.filter (R Q)).card :=
      lt_of_lt_of_le (by have := card_pos.mpr n;positivity) k
    obtain ⟨x,v⟩ := card_pos.mp (show 0 < (P.filter (R Q)).card by exact_mod_cast z)
    exact ⟨x,mem_filter.mp v⟩
  rw [min_eq_right m]
  rcases le_total t (b:ℝ) with r|r
  · rw [min_eq_left r]
    obtain ⟨V,g,z⟩ := v.net le_rfl T n
    exact ⟨V,g,(z.trans (Grid.upper_4 T)).trans (mul_le_mul_of_nonneg_right universal
      (show 0 ≤ t*(1+log t) by have := log_nonneg T;positivity))⟩
  rw [min_eq_right r]
  exact for_sites h T v n p a


end
end EpsNets3D.Transversals.Slice
