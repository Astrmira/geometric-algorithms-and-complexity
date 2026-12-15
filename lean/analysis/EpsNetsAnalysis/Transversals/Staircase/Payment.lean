module

public import EpsNetsAnalysis.Transversals.Pencil.Energy
public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil

variable {ι : Type} {P T : Finset ι} {Q : Set (Finset ι)}
  {k k₁ k₂ u v n C B d γ : ℝ} {r : ι → ℝ}

-- k 为绝对阈值，选择的始终是原样本的标号。
def AtScale (P : Finset ι) (Q : Set (Finset ι)) (r : ι → ℝ) (γ C : ℝ) : Prop :=
  ∀ S ⊆ P, ∀ B k : ℝ, γ ≤ B → 0 < k → (∀ i ∈ S, r i ≤ B) →
    Pays S Q k (C * B / k * S.card)

theorem enlarge (h : Pays P Q k u) (hu : u ≤ v) : Pays P Q k v := by
  obtain ⟨S, hs, hc, hh⟩ := h
  exact ⟨S, hs, hc.trans hu, hh⟩

-- 两个碎片可以领取不等的阈值份额。这个步骤不依赖底层测度的几何来源。
theorem join (ht : T ⊆ P) (hk : k₁ + k₂ ≤ k)
    (ha : Pays (P \ T) Q k₁ u) (hb : Pays T Q k₂ v)
    (hc : u + v ≤ n) : Pays P Q k n := by
  obtain ⟨X, hx, hm, hu⟩ := ha
  obtain ⟨Y, hy, hp, hv⟩ := hb
  refine ⟨X ∪ Y, union_subset (hx.trans sdiff_subset) (hy.trans ht), ?_, ?_⟩
  · have he : ((X ∪ Y).card : ℝ) ≤ X.card + (Y.card : ℝ) := by
      exact_mod_cast card_union_le X Y
    linarith
  intro A hA he
  have hf : A ∩ P ⊆ (A ∩ (P \ T)) ∪ (A ∩ T) := by
    intro i hi
    obtain ⟨hi, hj⟩ := mem_inter.mp hi
    by_cases hj' : i ∈ T
    · exact mem_union_right _ (mem_inter.mpr ⟨hi, hj'⟩)
    exact mem_union_left _ (mem_inter.mpr ⟨hi, mem_sdiff.mpr ⟨hj, hj'⟩⟩)
  have hr : ((A ∩ P).card : ℝ) ≤ (A ∩ (P \ T)).card + ((A ∩ T).card : ℝ) := by
    exact_mod_cast (card_le_card hf).trans (card_union_le _ _)
  rw [union_inter_distrib_right]
  by_cases hz : k₂ ≤ ((A ∩ T).card : ℝ)
  · exact (hv A hA hz).mono subset_union_right
  exact (hu A hA (by linarith)).mono subset_union_left

def above (P : Finset ι) (r : ι → ℝ) (B : ℝ) := P.filter fun i => B < r i

theorem below {i : ι} (hi : i ∈ P \ above P r B) : r i ≤ B := by
  exact le_of_not_gt fun h => (mem_sdiff.mp hi).2 (mem_filter.mpr ⟨(mem_sdiff.mp hi).1,h⟩)

theorem above_card (hB : 0 < B) (hd : 0 ≤ d) (hr : ∀ i ∈ P, 0 ≤ r i) :
    ((above P r B).card : ℝ) ≤ (∑ i ∈ P, r i ^ d) / B ^ d := by
  apply (le_div_iff₀ (by positivity : 0 < B^d)).mpr
  calc
    _ = ∑ _i ∈ above P r B, B ^ d := by rw [sum_const,nsmul_eq_mul]
    _ ≤ ∑ i ∈ above P r B, r i ^ d := by
      exact sum_le_sum fun i hi => rpow_le_rpow hB.le (mem_filter.mp hi).2.le hd
    _ ≤ _ := sum_le_sum_of_subset_of_nonneg (filter_subset ..)
      fun i hi _ => rpow_nonneg (hr i hi) d

theorem on_lower (hC : 0 ≤ C) (hB : 0 < B) (hk : 0 < k) (hg : γ ≤ B)
    (hp : AtScale P Q r γ C) :
    Pays (P \ above P r B) Q k (C*B/k*P.card) := by
  apply enlarge (hp _ sdiff_subset B k hg hk (fun _ hi => below hi))
  exact mul_le_mul_of_nonneg_left (Nat.cast_le.mpr (card_le_card sdiff_subset)) (by positivity)

theorem restrict_scale (ht : T ⊆ P) (hp : AtScale P Q r γ C) : AtScale T Q r γ C :=
  fun S hs => hp S (hs.trans ht)

end
end EpsNets3D.Transversals.Staircase
