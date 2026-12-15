module

public import EpsNetsAnalysis.Transversals.Staircase.Parts
public import EpsNetsAnalysis.Transversals.Staircase.SpectralBudget

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Module
open scoped RealInnerProductSpace

variable {E ι : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
  [FiniteDimensional ℝ E] [Fintype ι]
  (T : E →ₗ[ℝ] EuclideanSpace ℝ ι)

open Pencil

-- 将七个方向的几何拆分定理直接接到第八个奇异值。求值列数固定为十四。
theorem eighth [Nonempty ι] (hn : finrank ℝ E = 14) :
    ∃ A : ℝ, 0 < A ∧ ∀ (Q : Set (Finset ι)) (a : ℝ → ℝ) (D B u k : ℝ),
      Monotone a → (∀ t, 0 < a t) → 0 < D → 1 ≤ B → 0 < u → 0 < k →
      √(7:ℝ) * (T.singularValues 7 / √(Fintype.card ι:ℝ)) ≤ B*u →
      (∀ f : Fin 7 → E, Orthonormal ℝ f →
          Subdivide univ Q (fun i => worst T f i/u) D a) →
      let R := A*D*B/k*Fintype.card ι
      Pays univ Q k (a R * R) := by
  obtain ⟨A,hA,hs⟩ := middle (ι := ι) (q := 2) (by norm_num)
  refine ⟨A,hA,?_⟩
  intro Q a D B u k ha hp hD hB hu hk hσ ht
  obtain ⟨f,hf,he⟩ := normalized_tail (m := 7) T hn (by decide)
  have hval := T.singularValues_nonneg 7
  have hh : (∑ i, (worst T f i/u)^(2:ℝ)) ≤ (univ : Finset ι).card * B^(2:ℝ) := by
    simp only [rpow_two, div_pow, ← sum_div, card_univ]
    apply (div_le_iff₀ (by positivity)).mpr
    calc
      _ ≤ Fintype.card ι * (√(7:ℝ) * (T.singularValues 7 / √(Fintype.card ι:ℝ)))^2 := by
        simpa using he
      _ ≤ Fintype.card ι * (B*u)^2 :=
        mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (by positivity) hσ 2) (by positivity)
      _ = _ := by ring
  simpa only [card_univ] using hs univ Q _ a B D k ha hp hD hB hk
    (fun i _ => div_nonneg (worst_nonneg T f i) hu.le) hh (ht f hf)

end
end EpsNets3D.Transversals.Staircase
