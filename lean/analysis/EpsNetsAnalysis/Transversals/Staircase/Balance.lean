module

public import EpsNetsAnalysis.Transversals.Moduli.Powers
public import Mathlib.Tactic.GCongr

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {s u m ρ h e δ η : ℝ}

-- m 是两个法向尺度除以行范数后的较小值，e² 是到三条子式的拟合误差。
def contact (s m e δ : ℝ) : ℝ := δ * (1/s^4 + 1/(s^2*m) + e/m^2) / e^2

theorem transfer_scale (hs : 0 < s) (hu : 0 < u) (hm : 0 < m)
    (he : 0 < e) (hd : 0 ≤ δ) (hi : u ≤ s*e) :
    contact s m e δ ≤ δ * (1/(s^2*u^2) + 1/(m*u^2) + s/(u*m^2)) := by
  have hi' := pow_le_pow_left₀ hu.le hi 2
  unfold contact
  rw [mul_div_assoc,add_div,add_div]
  apply mul_le_mul_of_nonneg_left _ hd
  apply add_le_add
  · apply add_le_add
    · field_simp
      nlinarith only [hi']
    · field_simp
      nlinarith only [hi']
  field_simp
  simpa only [mul_comm] using hi

-- 在三次预算下先控制归一化误差乘最短法向尺度。
theorem cubic (hs : 0 < s) (hs' : s ≤ 1) (hu : 0 < u) (hm : 0 < m)
    (hm' : m ≤ u) (he : 0 < e) (hρ : 0 < ρ) (hi : u ≤ s*e)
    (hsρ : ρ ≤ η*s^2) (huρ : ρ ≤ η*u) (hh : h^2 ≤ contact s m e (ρ^3)) :
    (m*h)^2 ≤ 3*η*ρ^2 := by
  have hb := hh.trans (transfer_scale hs hu hm he (by positivity) hi)
  have hl : m^2/(s^2*u^2) ≤ 1/s^2 := by
    field_simp
    exact pow_le_pow_left₀ hm.le hm' _
  have ht : m/u^2 ≤ 1/u := by field_simp; exact hm'
  have hv : s/u ≤ 1/u := by gcongr
  have hw : ρ*(1/s^2) ≤ η := by field_simp; linarith only [hsρ]
  have hx : ρ*(1/u) ≤ η := by field_simp; linarith only [huρ]
  calc
    _ ≤ m^2 * (ρ^3 * (1/(s^2*u^2) + 1/(m*u^2) + s/(u*m^2))) := by
      rw [mul_pow]
      exact mul_le_mul_of_nonneg_left hb (sq_nonneg _)
    _ = ρ^3 * (m^2/(s^2*u^2)+m/u^2+s/u) := by field_simp
    _ ≤ ρ^3 * (1/s^2 + 1/u + 1/u) :=
      mul_le_mul_of_nonneg_left (add_le_add (add_le_add hl ht) hv) (by positivity)
    _ ≤ _ := by
      have hy : ρ*(1/s^2+1/u+1/u) ≤ 3*η := by linarith only [hw,hx]
      linarith only [mul_le_mul_of_nonneg_left hy (sq_nonneg ρ)]

-- 四次预算直接给出物理坐标上的误差，与可变切平面的计数无关。
theorem quartic (hs : 0 < s) (hs' : s ≤ 1) (hu : 0 < u) (hu' : u ≤ 1)
    (hm : 0 < m) (he : 0 < e) (hρ : 0 < ρ) (hρ' : ρ ≤ 1) (hi : u ≤ s*e)
    (hsρ : ρ ≤ η*s^2) (hmρ : ρ ≤ η*m) (hh : h^2 ≤ contact s m e (ρ^4)) :
    (u*h)^2 ≤ (2*η + η^2)*ρ^2 := by
  have hb := hh.trans (transfer_scale hs hu hm he (by positivity) hi)
  have hv : ρ^2*(s*u/m^2) ≤ η^2 := by
    have hη : 0 < η := pos_of_mul_pos_left (hρ.trans_le hmρ) hm.le
    have hle := pow_le_pow_left₀ hρ.le hmρ 2
    field_simp
    nlinarith only [hle, mul_le_mul_of_nonneg_left
      ((mul_le_of_le_one_left hu.le hs').trans hu') (sq_nonneg ρ)]
  have hx : ρ^2*(1/m) ≤ η := by field_simp; nlinarith only [hmρ,hρ,hρ']
  have hw : ρ^2*(1/s^2) ≤ η := by field_simp; nlinarith only [hsρ,hρ,hρ']
  calc
    _ ≤ u^2 * (ρ^4 * (1/(s^2*u^2) + 1/(m*u^2) + s/(u*m^2))) := by
      rw [mul_pow]
      exact mul_le_mul_of_nonneg_left hb (sq_nonneg _)
    _ = ρ^4 * (1/s^2+1/m+s*u/m^2) := by field_simp
    _ ≤ _ := by
      have hy : ρ^2*(1/s^2+1/m+s*u/m^2) ≤ 2*η+η^2 := by linarith only [hw,hx,hv]
      linarith only [mul_le_mul_of_nonneg_left hy (sq_nonneg ρ)]

end
end EpsNets3D.Transversals.Staircase
