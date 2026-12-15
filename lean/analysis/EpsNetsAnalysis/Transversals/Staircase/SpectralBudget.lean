module

public import EpsNetsAnalysis.Transversals.Staircase.Spectrum
public import EpsNetsAnalysis.Transversals.Staircase.Critical

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Module
open scoped RealInnerProductSpace

variable {E ι : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
  [FiniteDimensional ℝ E] [Fintype ι] {m n : ℕ}
  (T : E →ₗ[ℝ] EuclideanSpace ℝ ι)

open Pencil

variable [NeZero m]

-- 每行取这 m 个方向的最大绝对残差，保留重复标号。
def worst (f : Fin m → E) (i : ι) : ℝ :=
  univ.sup' univ_nonempty (fun j => |T (f j) i|)

omit [FiniteDimensional ℝ E] [Fintype ι] in
theorem below_worst (f : Fin m → E) (i : ι) (j : Fin m) :
    |T (f j) i| ≤ worst T f i := le_sup' (fun j => |T (f j) i|) (mem_univ j)

omit [FiniteDimensional ℝ E] [Fintype ι] in
theorem worst_nonneg (f : Fin m → E) (i : ι) : 0 ≤ worst T f i :=
  (abs_nonneg _).trans (below_worst T f i 0)

omit [FiniteDimensional ℝ E] in
theorem energy_worst (f : Fin m → E) :
    (∑ i, worst T f i ^ 2) ≤ ∑ j, ‖T (f j)‖ ^ 2 := by
  simp_rw [EuclideanSpace.real_norm_sq_eq]
  rw [sum_comm]
  refine sum_le_sum fun i _ => ?_
  obtain ⟨j,hj,he⟩ := exists_mem_eq_sup' univ_nonempty fun j => |T (f j) i|
  unfold worst
  rw [he,sq_abs]
  exact single_le_sum (f := fun j => (T (f j) i)^2) (fun _ _ => sq_nonneg _) hj

theorem normalized_tail [Nonempty ι] (hn : finrank ℝ E = n) (hm : m ≤ n) :
    ∃ f : Fin m → E, Orthonormal ℝ f ∧
      (∑ i, worst T f i ^ 2) ≤ Fintype.card ι * (√(m:ℝ) * (T.singularValues (n-m) / √(Fintype.card ι:ℝ)))^2 := by
  obtain ⟨f,hf,hs⟩ := right_tail T hn hm
  refine ⟨f,hf,(energy_worst T f).trans (hs.trans ?_)⟩
  rw [mul_pow,div_pow,Real.sq_sqrt (by positivity), Real.sq_sqrt (by positivity)]
  exact le_of_eq (by field_simp)

theorem spectral_of_budget [Nonempty ι] (hn : finrank ℝ E = n) (hm : m ≤ n)
    {f : Fin m → E} (hf : Orthonormal ℝ f) {δ : ℝ} (hδ : 0 ≤ δ)
    (hb : ∀ i, worst T f i ≤ δ) :
    T.singularValues (n-m) / √(Fintype.card ι:ℝ) ≤ √(m:ℝ)*δ := by
  have hsg := T.singularValues_nonneg (n-m)
  apply (sq_le_sq₀ (by positivity) (by positivity)).mp
  rw [div_pow,mul_pow,Real.sq_sqrt (by positivity),Real.sq_sqrt (by positivity)]
  apply (div_le_iff₀ (by positivity)).mpr
  apply (lower_energy T hn hm hf).trans
  simp_rw [EuclideanSpace.real_norm_sq_eq]
  calc
    _ ≤ ∑ _j : Fin m, ∑ _i : ι, δ^2 := by
      refine sum_le_sum fun j _ => sum_le_sum fun i _ => ?_
      simpa only [sq_abs] using pow_le_pow_left₀ (abs_nonneg _) ((below_worst T f i j).trans (hb i)) 2
    _ = _ := by simp; ring

-- 该结论的唯一几何前提是任意正交系上的单尺度网。奇异向量、矩和选点均在结论内构造。
theorem spectral_net [Nonempty ι] (hn : finrank ℝ E = n) (hm : m ≤ n)
    {p : ℝ} (hp : (1:ℝ)/2 < p) :
    ∃ A : ℝ, 0 < A ∧ ∀ (Q : Set (Finset ι)) (C γ k : ℝ),
      0 ≤ C → 0 < γ → 0 < k →
      (∀ f : Fin m → E, Orthonormal ℝ f →
        AtScale univ Q (fun i => worst T f i ^ p⁻¹) γ (C/γ)) →
      Pays univ Q k (A*C*(1+(√(m:ℝ) * (T.singularValues (n-m) / √(Fintype.card ι:ℝ)))^p⁻¹/γ)/k*Fintype.card ι) := by
  obtain ⟨A,hA,hs⟩ := moment (ι := ι) (p := p) (q := 2) (by linarith) (by linarith) (by norm_num)
  refine ⟨A,hA,?_⟩
  intro Q C γ k hC hg hk hscale
  obtain ⟨f,hf,he⟩ := normalized_tail (m := m) T hn hm
  have hsg := T.singularValues_nonneg (n-m)
  let M := √(m:ℝ) * (T.singularValues (n-m) / √(Fintype.card ι:ℝ))
  have hM : 0 ≤ M := by unfold M; positivity
  have hh : (∑ i ∈ (univ : Finset ι), worst T f i ^ (2:ℝ)) ≤
      (univ : Finset ι).card * M^(2:ℝ) := by
    simpa only [M,Real.rpow_two,card_univ] using he
  simpa only [card_univ,M] using
    hs univ Q (worst T f) C γ M k hC hg hM hk (fun i _ => worst_nonneg T f i) hh (hscale f hf)

theorem critical_spectral_net [Nonempty ι] (hn : finrank ℝ E = n) (hm : m ≤ n) (J : ℕ)
    (Q : Set (Finset ι)) {C γ k : ℝ} (hC : 0 ≤ C) (hg : 0 < γ) (hk : 0 < k)
    (hscale : ∀ f : Fin m → E, Orthonormal ℝ f →
        AtScale univ Q (fun i => worst T f i ^ 2) γ (C/γ))
    (hvc : ∀ S ⊆ (univ : Finset ι), Pays S Q (k/3) (C*2^J/(k/3)*S.card)) :
    Pays univ Q k (3*C/k * (Fintype.card ι +
      (2*J+3:ℝ) * (Fintype.card ι * (√(m:ℝ) * (T.singularValues (n-m) / √(Fintype.card ι:ℝ)))^2)/γ)) := by
  obtain ⟨f,hf,he⟩ := normalized_tail (m := m) T hn hm
  refine enlarge (at_one J hk hC hg (fun _ _ => sq_nonneg _) (hscale f hf) hvc) ?_
  rw [card_univ]
  exact mul_le_mul_of_nonneg_left (add_le_add le_rfl (div_le_div_of_nonneg_right
    (mul_le_mul_of_nonneg_left he (by positivity)) hg.le)) (by positivity)

end
end EpsNets3D.Transversals.Staircase
