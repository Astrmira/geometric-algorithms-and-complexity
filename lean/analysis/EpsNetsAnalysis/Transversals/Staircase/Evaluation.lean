module

public import EpsNetsAnalysis.Transversals.Staircase.ThreeTubes
public import EpsNetsAnalysis.Transversals.Staircase.FourTubes

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
open Module
variable {G E I : Type} [NormedAddCommGroup G] [InnerProductSpace ℝ G]
    [FiniteDimensional ℝ G] {V : I → G} {B δ : ℝ} {m : ℕ} {f : Fin m → G}

-- 从逐点正交方程直接导出整个求值向量族到同一个低维线性空间的距离。
theorem near_complement (hδ : 0 ≤ δ) (hf : Orthonormal ℝ f)
    (he : ∀ i j, |⟪f j,V i⟫| ≤ δ) :
    NearSpace V (finrank ℝ G - m) (√(m:ℝ) * δ) := by
  let L := Submodule.span ℝ (Set.range f)
  let c (i : I) (j : Fin m) := ⟪f j,V i⟫
  let p (i : I) := ∑ j : Fin m, c i j • f j
  have hL : finrank ℝ L = m := by
    rw [show L = Submodule.span ℝ (Set.range f) by rfl,
      finrank_span_eq_card hf.linearIndependent,Fintype.card_fin]
  have hm (i : I) : V i - p i ∈ Lᗮ := by
    rw [Submodule.mem_orthogonal]
    intro v hv
    induction hv using Submodule.span_induction with
    | mem v hv =>
      obtain ⟨j,rfl⟩ := hv
      rw [inner_sub_right,show ⟪f j,p i⟫ = c i j from hf.inner_right_fintype _ _]
      exact sub_self _
    | zero => simp
    | add _ _ _ _ h1 h2 => rw [inner_add_left,h1,h2,zero_add]
    | smul a _ _ h => rw [real_inner_smul_left,h,mul_zero]
  refine ⟨Lᗮ,fun i => ⟨_,hm i⟩,?_,?_⟩
  · have hl := L.finrank_add_finrank_orthogonal
    omega
  intro i
  change ‖V i - (V i - p i)‖ ≤ _
  rw [sub_sub_cancel]
  apply le_of_sq_le_sq _ (by positivity)
  rw [mul_pow, Real.sq_sqrt (by positivity), ← real_inner_self_eq_norm_sq]
  calc
    _ = ∑ j, c i j ^ 2 := by
      unfold p
      rw [sum_inner]
      refine sum_congr rfl (fun j _ => ?_)
      rw [real_inner_smul_left,hf.inner_right_fintype,pow_two]
    _ ≤ ∑ _j : Fin m, δ^2 := by
      refine sum_le_sum (fun j _ => ?_)
      rw [← sq_abs]
      exact pow_le_pow_left₀ (abs_nonneg _) (he i j) _
    _ = _ := by simp

variable [NormedAddCommGroup E] [InnerProductSpace ℝ E] [Fintype I] [Nonempty I] {X : I → E}

theorem ten_equations (H : Evaluates X V B) (hn : finrank ℝ G = 14) (hB : 0 ≤ B)
    (hδ : 0 ≤ δ) (hm : 10 ≤ m) (hf : Orthonormal ℝ f) (he : ∀ i j, |⟪f j,V i⟫| ≤ δ) :
    TubeCover X (√(30 * B * (√(m:ℝ) * δ))) := by
  obtain ⟨L,A,hL,hA⟩ := near_complement hδ hf he
  have hr : NearSpace V 4 (√(m:ℝ) * δ) := ⟨L,A,by omega,hA⟩
  exact four_tubes H hr (by positivity) hB (by positivity) (Real.sq_sqrt (by positivity)).ge

theorem eleven_equations (H : Evaluates X V B) (hn : finrank ℝ G = 14) (hB : 0 ≤ B)
    (hδ : 0 ≤ δ) (hm : 11 ≤ m) (hf : Orthonormal ℝ f) (he : ∀ i j, |⟪f j,V i⟫| ≤ δ) :
    let w := √(30 * B * (√(m:ℝ) * δ))
    (∃ a b, ∀ i, ht X i a b ≤ w) ∨
      (∃ a b c, ∀ i, ‖X i-X a‖ ≤ w ∨ ‖X i-X b‖ ≤ w ∨ ‖X i-X c‖ ≤ w) := by
  obtain ⟨L,A,hL,hA⟩ := near_complement hδ hf he
  have hr : NearSpace V 3 (√(m:ℝ) * δ) := ⟨L,A,by omega,hA⟩
  exact three_tubes H hr (by positivity) hB (by positivity) (Real.sq_sqrt (by positivity)).ge

end
end EpsNets3D.Transversals.Staircase
