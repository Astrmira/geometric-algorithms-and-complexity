module

public import Mathlib.Analysis.InnerProductSpace.SingularValues

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace

variable {G I : Type} [NormedAddCommGroup G] [InnerProductSpace ℝ G]
    [FiniteDimensional ℝ G] {n r : ℕ} {B σ w : ℝ}

-- 在同一个低维空间中逐行逼近。用显式逼近向量保留维数和误差。
def NearSpace (V : I → G) (r : ℕ) (σ : ℝ) : Prop :=
  ∃ (L : Submodule ℝ G) (A : I → L), Module.finrank ℝ L ≤ r ∧ ∀ i, ‖V i - A i‖ ≤ σ

theorem small_dependence {V : I → G} (H : NearSpace V r σ) (idx : Fin n → I)
    (hr : r < n) :
    ∃ (c : Fin n → ℝ) (k : Fin n), 0 < |c k| ∧
      ‖∑ j, c j • V (idx j)‖ ≤ (n:ℝ) * (|c k| * σ) := by
  obtain ⟨L,A,hL,hA⟩ := H
  have hd : ¬LinearIndependent ℝ (A ∘ idx) := by
    intro hh
    have ht := hh.fintype_card_le_finrank
    rw [Fintype.card_fin] at ht
    omega
  obtain ⟨c, hc, j, hj⟩ := Fintype.not_linearIndependent_iff.mp hd
  obtain ⟨k, _, hk⟩ := univ.exists_max_image (fun i => |c i|) ⟨j,mem_univ _⟩
  refine ⟨c,k,(abs_pos.mpr hj).trans_le (hk j (mem_univ _)),?_⟩
  have ha : (∑ i, c i • (A (idx i) : G)) = 0 := by
    simpa only [map_sum, map_smul, map_zero, Function.comp_apply, Submodule.subtype_apply]
      using congrArg L.subtype hc
  calc
    _ = ‖∑ i, c i • (V (idx i) - (A (idx i) : G))‖ := by
      simp only [smul_sub, sum_sub_distrib, ha, sub_zero]
    _ ≤ ∑ i, ‖c i • (V (idx i) - (A (idx i) : G))‖ := norm_sum_le _ _
    _ ≤ ∑ _i : Fin n, |c k| * σ := by
      refine sum_le_sum fun i _ => ?_
      rw [norm_smul, Real.norm_eq_abs]
      exact mul_le_mul (hk i (mem_univ _)) (hA (idx i)) (norm_nonneg _) (abs_nonneg _)
    _ = _ := by simp

-- 以最大系数处的隔离多项式测试同一个线性相关式。
theorem no_isolators {V : I → G} (H : NearSpace V r σ) (idx : Fin n → I)
    (hr : r < n) (hn : n ≤ 5) (hσ : 0 ≤ σ) (hB : 0 ≤ B) (hw : 30*B*σ ≤ w^2)
    (test : ∀ k : Fin n, ∃ F : G, ‖F‖ ≤ B ∧ w^2 / 6 < ⟪F,V (idx k)⟫ ∧
      ∀ i : Fin n, i ≠ k → ⟪F,V (idx i)⟫ = 0) : False := by
  obtain ⟨c,k,hk,hc⟩ := small_dependence H idx hr
  obtain ⟨F, hb, hp, hz⟩ := test k
  have he : ⟪F,∑ i, c i • V (idx i)⟫ = c k * ⟪F,V (idx k)⟫ := by
    rw [inner_sum, sum_eq_single k,real_inner_smul_right]
    · intro j _ hj
      rw [real_inner_smul_right,hz j hj,mul_zero]
    · simp
  have ht := abs_real_inner_le_norm F (∑ i, c i • V (idx i))
  rw [he,abs_mul,abs_of_pos (show 0 < ⟪F,V (idx k)⟫ by nlinarith [sq_nonneg w])] at ht
  have hn' : (n:ℝ) ≤ 5 := by exact_mod_cast hn
  have hb' : B * ((n:ℝ)* (|c k| * σ)) ≤ B * (5 * (|c k| * σ)) :=
    mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_right hn' (by positivity)) hB
  have ht' := (ht.trans (mul_le_mul hb hc (norm_nonneg _) hB)).trans hb'
  have hp' : 5 * B * σ < ⟪F,V (idx k)⟫ := by linarith
  exact (mul_lt_mul_of_pos_left hp' hk).not_ge (by linarith)

end
end EpsNets3D.Transversals.Staircase
