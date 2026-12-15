module

public import EpsNetsAnalysis.Transversals.Staircase.TubeNet
public import EpsNetsAnalysis.Transversals.Staircase.Payment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
open Module Pencil

variable {E G I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [NormedAddCommGroup G] [InnerProductSpace ℝ G]

-- 负分集由原标号上的仿射判别给出，法向范数至多一。
def Separated (X : I → E) (γ : ℝ) (A : Finset I) : Prop :=
  ∃ (v : E) (b : ℝ), ‖v‖ ≤ 1 ∧
    (∀ i, γ ≤ |⟪v,X i⟫ + b|) ∧ (∀ i, i ∈ A ↔ ⟪v,X i⟫ + b < 0)

theorem full_hits [Fintype I] {X : I → E} {C : ℕ} {γ : ℝ}
    (h : ∃ T : Finset I, T.card ≤ C ∧ ∀ (v : E) (b : ℝ), ‖v‖ ≤ 1 →
      (∃ i, ⟪v,X i⟫ + b ≤ -γ) → ∃ j ∈ T, ⟪v,X j⟫ + b < 0)
    (k : ℝ) (hk : 0 < k) : Pays univ {A | Separated X γ A} k C := by
  obtain ⟨T,hT,hh⟩ := h
  refine ⟨T,subset_univ _,by exact_mod_cast hT,?_⟩
  rintro A ⟨v,b,hv,hg,ha⟩ hc
  rw [inter_univ] at hc
  have hp : 0 < A.card := by exact_mod_cast hk.trans_le hc
  obtain ⟨i,hi⟩ := card_pos.mp hp
  have ht := (ha i).mp hi
  have hm := hg i
  rw [abs_of_neg ht] at hm
  obtain ⟨j,hj,hf⟩ := hh v b hv ⟨i,by linarith⟩
  exact ⟨j,mem_inter.mpr ⟨hj,(ha j).mpr hf⟩⟩

-- 维数、系数范数及预算常数固定后，先给出统一网大小，再量化样本、方程组与阈值。
theorem constant_net (E : Type) [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [FiniteDimensional ℝ E] (B D : ℝ) (hB : 0 ≤ B) (hD : 0 ≤ D) :
    ∃ C : ℕ, ∀ (I G : Type) [Fintype I] [Nonempty I] [NormedAddCommGroup G]
      [InnerProductSpace ℝ G] [FiniteDimensional ℝ G]
      (X : I → E) (V : I → G) (m : ℕ) (f : Fin m → G) (γ : ℝ),
      Evaluates X V B → finrank ℝ G = 14 → 10 ≤ m → Orthonormal ℝ f → 0 < γ →
      (∀ i j, |⟪f j,V i⟫| ≤ D * γ^2) → ∀ k : ℝ, 0 < k →
        Pays univ {A | Separated X γ A} k C := by
  obtain ⟨C,hC⟩ := tube_net E (√(30 * B * (√(14:ℝ) * D)))
  refine ⟨C,?_⟩
  intro I G _ _ _ _ _ X V m f γ H hn hm hf hg he k hk
  have hc := ten_equations H hn hB (by positivity : 0 ≤ D * γ^2) hm hf he
  apply full_hits (hC I X γ _ hg _ hc) k hk
  have h := hf.linearIndependent.fintype_card_le_finrank
  rw [Fintype.card_fin,hn] at h
  have hu : (m:ℝ) ≤ 14 := by exact_mod_cast h
  calc
    _ ≤ √((30 * B * (√(14:ℝ) * D)) * γ^2) := by
      apply Real.sqrt_le_sqrt
      have h1 := Real.sqrt_le_sqrt hu
      linarith [mul_le_mul_of_nonneg_left h1 (by positivity : 0 ≤ 30*B*D*γ^2)]
    _ = _ := by rw [Real.sqrt_mul (by positivity),Real.sqrt_sq hg.le]

end
end EpsNets3D.Transversals.Staircase
