module

public import EpsNetsAnalysis.Transversals.Staircase.Integrate

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Pencil
variable {ι : Type} {P : Finset ι} {Q : Set (Finset ι)} {δ : ι → ℝ}
    {C M B t q k : ℝ}

-- 对数层代价只用到原测试族在子集上的网，不需要移动测试阈值。
def LogScale (P : Finset ι) (Q : Set (Finset ι)) (δ : ι → ℝ) (t C : ℝ) : Prop :=
  ∀ S ⊆ P, ∀ L k : ℝ, 0 ≤ L → 0 < k → (∀ i ∈ S, δ i ≤ L) →
    Pays S Q k (C * log (2 + L/t) / k * S.card)

theorem log_factor (hM : 0 ≤ M) (ht : 0 < t) (hB : 1 ≤ B) (hq : 0 < q) :
    log (2 + B^(2/q)*(M+t)/t) ≤ (log (2+M/t)+1+2/q) * B := by
  have hb : 0 < B := by linarith
  have hl : 1 ≤ B^(2/q) := one_le_rpow hB (by positivity)
  have hlog : 0 ≤ log (2+M/t) := log_nonneg (by linarith [div_nonneg hM ht.le])
  calc
    _ ≤ log (B^(2/q) * ((2+M/t) * 2)) := by
      apply log_le_log (by positivity)
      have hj : (B^(2/q)*(M+t))/t = B^(2/q)*(M/t+1) := by field_simp
      rw [hj]
      nlinarith [mul_nonneg (by positivity : 0 ≤ B^(2/q)) (div_nonneg hM ht.le)]
    _ = 2/q * log B + (log (2+M/t) + log 2) := by
      rw [log_mul (by positivity) (by positivity),log_mul (by positivity) (by norm_num), log_rpow hb]
    _ ≤ _ := by
      have h1 := log_le_sub_one_of_pos (by norm_num : (0:ℝ)<2)
      have h2 := mul_le_mul_of_nonneg_left (log_le_sub_one_of_pos hb) (by positivity : 0 ≤ 2/q)
      nlinarith [mul_nonneg (sub_nonneg.mpr hB) hlog,show 0 < 2/q by positivity]

theorem log_at_scale (hδ : ∀ i ∈ P, 0 ≤ δ i) (hp : LogScale P Q δ t C)
    (ht : 0 < t) (hC : 0 ≤ C) (hM : 0 ≤ M) (hq : 0 < q) :
    AtScale P Q (fun i => (δ i / (M+t)) ^ (q/2)) 1 (C * (log (2+M/t)+1+2/q)) := by
  intro S hs B k hB hk hb
  have h : 0 < B := by linarith
  have hl : ∀ i ∈ S, δ i ≤ B^(2/q)*(M+t) := by
    intro i hi
    have hn := div_nonneg (hδ i (hs hi)) (by positivity : 0 ≤ M+t)
    have h1 := rpow_le_rpow (rpow_nonneg hn _) (hb i hi) (by positivity : 0 ≤ 2/q)
    rw [← rpow_mul hn, show q/2*(2/q) = 1 by field_simp, rpow_one] at h1
    exact (div_le_iff₀ (by positivity)).mp h1
  apply enlarge (hp S hs _ k (by positivity) hk hl)
  apply mul_le_mul_of_nonneg_right _ (by positivity)
  apply div_le_div_of_nonneg_right _ hk.le
  rw [mul_assoc C]
  exact mul_le_mul_of_nonneg_left (log_factor hM ht hB hq) hC

end
end EpsNets3D.Transversals.Staircase
