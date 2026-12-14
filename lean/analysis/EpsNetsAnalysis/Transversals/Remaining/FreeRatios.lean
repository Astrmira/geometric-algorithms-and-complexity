module

public import EpsNetsAnalysis.Transversals.Remaining.PaletteCopies
public import EpsNetsAnalysis.Transversals.Remaining.PaletteNet

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Real
open scoped Classical
noncomputable section

theorem palette_lower {R : ℝ} {s : ℕ} (rr : 2 ≤ R) (ss : 1 ≤ s) :
    ∃ S : Finset ℝ, S.card ≤ s ∧ (∀ x ∈ S, 0 < x) ∧ S.Nonempty ∧
      ∃ P : Finset Site, P.Nonempty ∧ ∀ N, StrongNet (opened (S:=S)) (1/R) P N → cost R s / 16 ≤ N.card := by
  obtain ⟨S,v,p,ne,P,a⟩ := (le_or_gt 2 (min (s:ℝ) R)).elim (many_ratios rr) (few_ratios rr ss)
  have rp : 0 < R := by linarith
  have nn := log_nonneg (le_min (by exact_mod_cast ss : 1 ≤ (s:ℝ)) (by linarith : 1 ≤ R))
  have b : 0 < cost R s / 16 := by unfold cost; positivity
  have m : 0 < (P.card:ℝ) := b.trans_le (a P (self_strong_net _ _ (by positivity) _))
  exact ⟨S,v,p,ne,P,card_pos.mp (Nat.cast_pos.mp m),a⟩

-- 同一常数对所有有限样本、全部实数门槛和所有轴比数成立。
theorem palette :
    ∃ C : ℝ, 0 < C ∧ ∀ (R : ℝ) (s : ℕ), 2 ≤ R → 1 ≤ s →
    (∀ S : Finset ℝ, S.card ≤ s → ∀ P : Finset Site, P.Nonempty →
      ∃ U, StrongNetAtLeast (contains (S:=S)) (1/R) P U ∧ (U.card:ℝ) ≤ C * cost R s) ∧
    (∃ S : Finset ℝ, S.card ≤ s ∧ (∀ x ∈ S, 0 < x) ∧ S.Nonempty ∧
      ∃ P : Finset Site, P.Nonempty ∧
        ∀ N, StrongNet (opened (S:=S)) (1/R) P N → cost R s / 16 ≤ N.card) := by
  refine ⟨coefficient,positive,?_⟩
  intro R s rr ss
  exact ⟨fun _ sc P n => palette_upper P n (by linarith) ss sc,palette_lower rr ss⟩

end
end EpsNets3D.Transversals.Ratios
