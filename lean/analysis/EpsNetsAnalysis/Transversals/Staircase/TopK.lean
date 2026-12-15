module

public import EpsNetsAnalysis.Transversals.Staircase.Payment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil

variable {ι : Type} {T W F P : Finset ι} {f : ι → ℝ} {γ c : ℝ}

-- T 是前 k 个得分，W 是候选 k 子集。外部替换各损失至少两倍间隔。
theorem replacements (he : W.card = T.card) (ht : T ⊆ F)
    (hg : γ ≤ c) (hu : ∀ i ∈ T, c ≤ f i) (hl : ∀ i ∈ W \ T, f i ≤ c)
    (hf : ∀ i ∈ W \ F, f i ≤ -γ) :
    (∑ i ∈ W, f i) + 2*γ*(W \ F).card ≤ ∑ i ∈ T, f i := by
  let A := W \ T
  let B := T \ W
  have ha : A.card = B.card := by
    unfold A B
    rw [card_sdiff,card_sdiff,inter_comm,he]
  have hr : W \ F ⊆ A := by
    intro i hi
    obtain ⟨hw,hg⟩ := mem_sdiff.mp hi
    exact mem_sdiff.mpr ⟨hw, fun hh => hg (ht hh)⟩
  have h₁ : ∑ i ∈ A \ (W \ F), f i ≤ ∑ _i ∈ A \ (W \ F), c :=
    sum_le_sum fun i hi => hl i (mem_sdiff.mp hi).1
  have h₂ : ∑ i ∈ W \ F, f i + 2*γ*(W \ F).card ≤ ∑ _i ∈ W \ F, c := by
    have hsum : ∑ i ∈ W \ F, (f i + 2*γ) ≤ ∑ _i ∈ W \ F, c :=
      sum_le_sum fun i hi => by linarith only [hf i hi,hg]
    rw [sum_add_distrib,sum_const,nsmul_eq_mul,mul_comm] at hsum
    exact hsum
  have h₃ : ∑ _i ∈ B, c ≤ ∑ i ∈ B, f i :=
    sum_le_sum fun i hi => hu i (mem_sdiff.mp hi).1
  have h₄ : ∑ _i ∈ A, c = ∑ _i ∈ B, c := by simp only [sum_const,ha]
  have h₅ : ∑ i ∈ A, f i + 2*γ*(W \ F).card ≤ ∑ _i ∈ A, c := by
    rw [← sum_sdiff hr, ← sum_sdiff hr (f := fun _ => c),add_assoc]
    exact add_le_add h₁ h₂
  have hc : ∑ i ∈ A, f i + 2*γ*(W \ F).card ≤ ∑ i ∈ B, f i := h₅.trans (h₄.le.trans h₃)
  have hr₁ : W \ (W ∩ T) = A := by ext i; simp [A]
  have hr₂ : T \ (W ∩ T) = B := by ext i; simp [B]
  have h₆ := sum_sdiff (inter_subset_left : W ∩ T ⊆ W) (f := f)
  have h₇ := sum_sdiff (inter_subset_right : W ∩ T ⊆ T) (f := f)
  rw [hr₁] at h₆
  rw [hr₂] at h₇
  linarith only [h₆,h₇,hc]

theorem three_quarters (hγ : 0 < γ) (he : W.card = T.card) (ht : T ⊆ F)
    (hg : γ ≤ c) (hu : ∀ i ∈ T, c ≤ f i) (hl : ∀ i ∈ W \ T, f i ≤ c)
    (hf : ∀ i ∈ W \ F, f i ≤ -γ)
    (hloss : ∑ i ∈ T, f i ≤ (∑ i ∈ W, f i) + γ/2*W.card) :
    3 * W.card ≤ 4 * (W ∩ F).card := by
  have hh := replacements he ht hg hu hl hf
  have hx : (4:ℝ)*(W \ F).card ≤ W.card :=
    le_of_mul_le_mul_left (by linarith only [hh,hloss]) hγ
  have hy : 4 * (W \ F).card ≤ W.card := by exact_mod_cast hx
  have hz := card_sdiff_add_card_inter W F
  omega

-- 候选集合上的局部网合并后仅含原始标号。
theorem local_nets {J : Finset ℕ} {W L : ℕ → Finset ι} {k C : ℝ} {Q : Set (Finset ι)}
    (hw : ∀ j ∈ J, W j ⊆ P) (hl : ∀ j ∈ J, L j ⊆ W j)
    (hc : ∀ j ∈ J, ((L j).card:ℝ) ≤ C)
    (hq : ∀ F ∈ Q, k ≤ ((F ∩ P).card:ℝ) →
      ∃ j ∈ J, 3 * (W j).card ≤ 4 * (W j ∩ F).card)
    (hh : ∀ j ∈ J, ∀ F ∈ Q, (W j).card ≤ 2 * (W j ∩ F).card → (L j ∩ F).Nonempty) :
    Pays P Q k (J.card*C) := by
  refine ⟨J.biUnion L, biUnion_subset.mpr (fun j hj => (hl j hj).trans (hw j hj)), ?_, ?_⟩
  · calc
      _ ≤ ∑ j ∈ J, ((L j).card:ℝ) := by exact_mod_cast card_biUnion_le
      _ ≤ ∑ _j ∈ J, C := sum_le_sum hc
      _ = _ := by rw [sum_const,nsmul_eq_mul]
  intro F hf hk
  obtain ⟨j,hj,he⟩ := hq F hf hk
  obtain ⟨i,hi⟩ := hh j hj F hf (by omega)
  exact ⟨i,mem_inter.mpr ⟨mem_biUnion.mpr ⟨j,hj,(mem_inter.mp hi).1⟩,(mem_inter.mp hi).2⟩⟩

end
end EpsNets3D.Transversals.Staircase
