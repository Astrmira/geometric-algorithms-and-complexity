module

public import EpsNetsAnalysis.Transversals.Remaining.SiteChoose

@[expose] public section
namespace EpsNets3D.Transversals.FreeSites
open Finset Nav
open scoped Classical
noncomputable section

open Filter Topology
variable {I : Type} {d : ℕ} {v : I → Space d} {S T : Finset I}

variable {J : Type} [Fintype I] [Fintype J]

theorem preserve (v : I → Space d) (f : J → Space d → ℝ) (ct : ∀ j, Continuous (f j)) :
    ∃ w : I → Space d, General w univ ∧
      ∀ i j, (0 < f j (v i) → 0 < f j (w i)) ∧ (f j (v i) < 0 → f j (w i) < 0) := by
  let U (i : I) (j : J) := {y | (0 < f j (v i) → 0 < f j y) ∧ (f j (v i) < 0 → f j y < 0)}
  have e (i j) : IsOpen (U i j) := by
    rcases lt_trichotomy 0 (f j (v i)) with a|a|a
    · simpa [U,a,a.not_gt] using (isOpen_lt (continuous_const (y:=(0:ℝ))) (ct j))
    · simp [U,← a]
    · simpa [U,a,a.not_gt] using (isOpen_lt (ct j) (continuous_const (y:=(0:ℝ))))
  have h (i : I) : (⋂ j, U i j).Nonempty :=
    ⟨v i,Set.mem_iInter.mpr fun _ => ⟨id,id⟩⟩
  obtain ⟨w,a,q⟩ := available (fun i => isOpen_iInter_of_finite (e i)) h univ
  exact ⟨w,a,fun i j => Set.mem_iInter.mp (q i (mem_univ _)) j⟩

theorem threshold (v : I → Space d) (f : Space d → ℝ) (t : ℝ) :
    ∃ r : ℝ, t < r ∧ ∀ i, t < f (v i) → r < f (v i) := by
  have b : ∀ᶠ r : ℝ in 𝓝[>] t, ∀ i, t < f (v i) → r < f (v i) := by
    refine eventually_all.mpr fun i => ?_
    by_cases h : t < f (v i)
    · exact ((eventually_lt_nhds h).filter_mono nhdsWithin_le_nhds).mono fun _ l _ => l
    exact Eventually.of_forall fun _ p => (h p).elim
  exact ((show ∀ᶠ r : ℝ in 𝓝[>] t, t < r from self_mem_nhdsWithin).and b).exists

theorem strict_tests (v : I → Space d) (f : J → Space d → ℝ) (t : J → ℝ)
    (ct : ∀ j, Continuous (f j)) :
    ∃ (w : I → Space d) (u : J → ℝ), General w univ ∧ ∀ i j,
      (t j < f j (v i) → u j < f j (w i)) ∧ (¬t j < f j (v i) → f j (w i) < u j) := by
  choose r a b using fun j => threshold v (f j) (t j)
  obtain ⟨w,h,p⟩ := preserve v (fun j y => f j y-r j) (fun j => (ct j).sub continuous_const)
  refine ⟨w,r,h,fun i j => ⟨fun q => ?_,fun q => ?_⟩⟩
  · exact sub_pos.mp ((p i j).1 (sub_pos.mpr (b j i q)))
  · exact sub_neg.mp ((p i j).2 (sub_neg.mpr ((not_lt.mp q).trans_lt (a j))))

end
end EpsNets3D.Transversals.FreeSites
