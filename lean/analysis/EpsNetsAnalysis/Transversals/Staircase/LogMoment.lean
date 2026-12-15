module

public import EpsNetsAnalysis.Transversals.Staircase.LogCost
public import EpsNetsAnalysis.Transversals.Staircase.SpectralBudget

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil
variable {ι : Type} {P : Finset ι} {Q : Set (Finset ι)} {δ : ι → ℝ}
    {C M B t q k : ℝ}

-- 先将任意正阶矩标准化为二阶矩，再按平方根分配局部阈值。
theorem log_energy (hδ : ∀ i ∈ P, 0 ≤ δ i) (hM : 0 ≤ M) (ht : 0 < t) (hq : 0 < q)
    (he : (∑ i ∈ P, δ i^q) ≤ P.card * M^q) :
    (∑ i ∈ P, ((δ i/(M+t))^(q/2))^(2:ℝ)) ≤ (P.card:ℝ) * (1:ℝ)^(2:ℝ) := by
  rw [one_rpow,mul_one]
  calc
    _ = (∑ i ∈ P, δ i^q) / (M+t)^q := by
      rw [sum_div]
      refine sum_congr rfl (fun i hi => ?_)
      have h := hδ i hi
      rw [← rpow_mul (by positivity),div_mul_cancel₀ q (by norm_num : (2:ℝ) ≠ 0),
        Real.div_rpow h (by positivity)]
    _ ≤ _ := (div_le_iff₀ (by positivity)).mpr (he.trans
      (mul_le_mul_of_nonneg_left (rpow_le_rpow hM (by linarith) hq.le) (by positivity)))

theorem log_net (ι : Type) :
    ∃ A : ℝ, 0 < A ∧ ∀ (P : Finset ι) (Q : Set (Finset ι)) (δ : ι → ℝ)
      (C M t q k : ℝ), 0 ≤ C → 0 ≤ M → 0 < t → 0 < q → 0 < k →
      (∀ i ∈ P, 0 ≤ δ i) → (∑ i ∈ P, δ i^q) ≤ P.card * M^q → LogScale P Q δ t C →
      Pays P Q k (A*(C*(log (2+M/t)+1+2/q))/k*P.card) := by
  obtain ⟨A,hA,hh⟩ := integrate (ι:=ι) (d:=2) (by norm_num)
  refine ⟨A,hA,?_⟩
  intro P Q δ C M t q k hC hM ht hq hk hd he hs
  have hh' : 0 ≤ log (2+M/t) := log_nonneg (by linarith [div_nonneg hM ht.le])
  simpa only [mul_one] using
    hh P Q (fun i => (δ i/(M+t))^(q/2)) (C*(log (2+M/t)+1+2/q)) 1 1 k (by positivity) (by norm_num) le_rfl hk
      (fun i hi => rpow_nonneg (div_nonneg (hd i hi) (by positivity)) _)
      (log_energy hd hM ht hq he) (log_at_scale hd hs ht hC hM hq)

open Module

-- 对 m=13、t=√γ 即为第二奇异值端点。几何输入仅为小残差子集上的对数代价。
theorem log_singular {E : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [FiniteDimensional ℝ E] [Fintype ι] [Nonempty ι] {m n : ℕ} [NeZero m]
    (T : E →ₗ[ℝ] EuclideanSpace ℝ ι) (hn : finrank ℝ E = n) (hm : m ≤ n) :
    ∃ A : ℝ, 0 < A ∧ ∀ (Q : Set (Finset ι)) (C t k : ℝ), 0 ≤ C → 0 < t → 0 < k →
      (∀ f : Fin m → E, Orthonormal ℝ f → LogScale univ Q (worst T f) t C) →
      Pays univ Q k (A*(C*(log (2+(√(m:ℝ)*(T.singularValues (n-m) /
        √(Fintype.card ι:ℝ)))/t)+1+2/2))/k*Fintype.card ι) := by
  obtain ⟨A,hA,hs⟩ := log_net ι
  refine ⟨A,hA,?_⟩
  intro Q C t k hC ht hk hscale
  obtain ⟨f,hf,he⟩ := normalized_tail (m := m) T hn hm
  have hn' := T.singularValues_nonneg (n-m)
  let M := √(m:ℝ)*(T.singularValues (n-m) / √(Fintype.card ι:ℝ))
  have hM : 0 ≤ M := by unfold M; positivity
  have hh : (∑ i ∈ (univ : Finset ι), worst T f i ^ (2:ℝ)) ≤
      (univ : Finset ι).card * M^(2:ℝ) := by
    simpa only [M,Real.rpow_two,card_univ] using he
  simpa only [card_univ,M] using
    hs univ Q (worst T f) C M t 2 k hC hM ht (by norm_num) hk
      (fun i _ => worst_nonneg T f i) hh (hscale f hf)

end
end EpsNets3D.Transversals.Staircase
