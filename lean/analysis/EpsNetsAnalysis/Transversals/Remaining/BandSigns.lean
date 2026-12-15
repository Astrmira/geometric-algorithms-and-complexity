module

public import EpsNetsAnalysis.Transversals.Remaining.BandSites

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def Strict (P : Prop) (v : ℝ) := (P → v < 0) ∧ (¬P → 0 < v)

theorem Strict.iff {P : Prop} {v : ℝ} (a : Strict P v) : v < 0 ↔ P :=
  ⟨fun h => by_contra fun b => (a.2 b).not_gt h,a.1⟩

theorem Strict.mul {P : Prop} {v c : ℝ} (a : Strict P v) (b : 0 < c) : Strict P (c*v) :=
  ⟨fun h => mul_neg_of_pos_of_neg b (a.1 h),fun h => mul_pos b (a.2 h)⟩

theorem stays_pos {f : ℝ → ℝ} (a : Continuous f) (b : 0 < f 0) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), 0 < f x :=
  (continuousAt_const.eventually_lt a.continuousAt b).filter_mono nhdsWithin_le_nhds

theorem Strict.later {P : Prop} {f : ℝ → ℝ} (b : Strict P (f 0)) (a : Continuous f) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), Strict P (f x) := by
  by_cases h : P
  · filter_upwards [stays_pos a.neg (neg_pos.mpr (b.1 h))] with x e
    exact ⟨fun _ => neg_pos.mp e,fun j => False.elim (j h)⟩
  · filter_upwards [stays_pos a (b.2 h)] with x e
    exact ⟨fun j => False.elim (h j),fun _ => e⟩

theorem small_inv {P : ℝ → Prop} (p : ∀ᶠ x in 𝓝[>] (0:ℝ), P x) :
    ∃ L : ℕ, 0 < L ∧ P (L:ℝ)⁻¹ := by
  have h : Tendsto (fun n : ℕ => (n:ℝ)⁻¹) atTop (𝓝[>] 0) :=
    tendsto_inv_atTop_nhdsGT_zero.comp tendsto_natCast_atTop_atTop
  exact ((eventually_gt_atTop 0).and (h.eventually p)).exists

def peak (l u a : ℝ) := (a-l+1/2)*(u+1/2-a)

theorem peak_strict {l u a : ℕ} (w : l ≤ u) :
    Strict (¬(l ≤ a ∧ a ≤ u)) (peak l u a) := by
  unfold peak
  constructor
  · intro b
    rcases show a+1 ≤ l ∨ u+1 ≤ a by omega with c|c
    · have d : (a:ℝ)+1 ≤ l := by exact_mod_cast c
      exact mul_neg_of_neg_of_pos (by linarith) (by linarith [show (l:ℝ) ≤ u by exact_mod_cast w])
    · have d : (u:ℝ)+1 ≤ a := by exact_mod_cast c
      exact mul_neg_of_pos_of_neg (by linarith [show (l:ℝ) ≤ u by exact_mod_cast w]) (by linarith)
  · intro b
    obtain ⟨x,y⟩ := not_not.mp b
    exact mul_pos (by linarith [show (l:ℝ) ≤ a by exact_mod_cast x])
      (by linarith [show (a:ℝ) ≤ u by exact_mod_cast y])

end
end EpsNets3D.Transversals.Bands
