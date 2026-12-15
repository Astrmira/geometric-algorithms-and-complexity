module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {D p a q γ K R : ℝ}

-- 先对总预算 R 选择平衡间隔。幂次可以是任意实数。
def criticalMargin (R D p q : ℝ) := R ^ (-(D+p*q)⁻¹)

theorem balance_identity (hR : 0 < R) (hD : 0 < D) (hp : 0 < p) (hq : 0 < q) :
    let y := criticalMargin R D p q
    y^(-D) = R^(D/(D+p*q)) ∧ y^(-D)/R = y^(p*q) := by
  dsimp only [criticalMargin]
  have hd : 0 < D+p*q := by positivity
  constructor
  · rw [← rpow_mul hR.le]
    congr 1
    field_simp
  rw [← rpow_mul hR.le,← rpow_mul hR.le]
  have he : -(D+p*q)⁻¹ * (-D) = -(D+p*q)⁻¹ * (p*q)+1 := by
    field_simp
    ring
  rw [he,rpow_add hR,rpow_one,mul_div_cancel_right₀ _ hR.ne']

-- 两个最坏情形上界的较小者在平衡间隔处交会。
theorem mean_power (hR : 0 < R) (hD : 0 < D) (ha : 0 < a)
    (hap : a ≤ p) (hq : 0 < q) (hg : 0 < γ) :
    min (γ^(-D)) ((R*γ^((p-a)*q))^(D/(D+a*q))) ≤ R^(D/(D+p*q)) := by
  let y := criticalMargin R D p q
  have hy : 0 < y := by unfold y criticalMargin; positivity
  obtain ⟨hy₁,hy₂⟩ := balance_identity hR hD (ha.trans_le hap) hq
  change y^(-D) = _ at hy₁
  change y^(-D)/R = y^(p*q) at hy₂
  rw [← hy₁]
  rcases le_total y γ with h|h
  · exact min_le_of_left_le (Real.rpow_le_rpow_of_nonpos hy h (neg_nonpos.mpr hD.le))
  apply min_le_of_right_le
  have hshift : R*y^((p-a)*q) = y^(-(D+a*q)) := by
    rw [show (p-a)*q = p*q + -(a*q) by ring,rpow_add hy,← hy₂,← mul_assoc,
      mul_div_cancel₀ _ hR.ne',← rpow_add hy]
    congr 1
    ring
  calc
    _ ≤ (R*y^((p-a)*q))^(D/(D+a*q)) :=
      rpow_le_rpow (by positivity) (mul_le_mul_of_nonneg_left
        (rpow_le_rpow hg.le h (mul_nonneg (sub_nonneg.mpr hap) hq.le)) hR.le) (by positivity)
    _ = _ := by
      rw [hshift, ← rpow_mul hy.le]
      congr 1
      field_simp

theorem endpoints :
    (3:ℝ)/(3+2*2*2) = 3/11 ∧ (3:ℝ)/(3+2*1*2) = 3/7 := by norm_num

end
end EpsNets3D.Transversals.Staircase
