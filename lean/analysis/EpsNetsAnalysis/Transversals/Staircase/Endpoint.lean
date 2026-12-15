module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {a b c e t L B η : ℝ}

-- 矩阵子式和两个线性关系中的顺序固定，避免交换列造成符号漂移。
def minor (a b x y : ℝ) : ℝ := a*y - b*x

theorem row_identity (a b c x y z : ℝ) :
    a * minor b c y z - b * minor a c x z + c * minor a b x y = 0 ∧
    x * minor b c y z - y * minor a c x z + z * minor a b x y = 0 := by
  unfold minor
  constructor <;> ring

-- 固定斜率后，第三个线性解的分子保留第一子式的误差项。
theorem mixed (a b c x y z r s u v θ : ℝ)
    (ha : a ≠ 0) (hb : u*a+v*b ≠ 0) (hθ : x = θ*a)
    (hr : minor a b x y = r)
    (hs : u * minor a c x z + v * minor b c y z = s) :
    y-θ*b = r/a ∧ z-θ*c = (s + v*c*r/a)/(u*a+v*b) := by
  unfold minor at *
  subst x r s
  constructor
  · field_simp
  field_simp
  ring

theorem double_contact (t z : ℝ) :
    t^2*(2*t*z-t^4)-z^2 = -(z-t^3)^2 := by ring

def falling3 (x : ℝ) : ℝ := x*(x-1)*(x-2)

theorem consecutive {x y : ℝ} (h : y = x+1 ∨ x = y+1)
    (hx : x ≠ 0) (hx' : x ≠ 1) (hy : y ≠ 0) (hy' : y ≠ 1) :
    falling3 x ≠ falling3 y := by
  unfold falling3
  intro he
  rcases h with h|h
  · have ht : x * (x-1) = 0 := by rw [h] at he; linarith
    exact mul_ne_zero hx (sub_ne_zero.mpr hx') ht
  have ht : y * (y-1) = 0 := by rw [h] at he; linarith
  exact mul_ne_zero hy (sub_ne_zero.mpr hy') ht

-- 当切平面的宽度不足时，分开 a 和 e 谁更大两种情形。t 表示 λ。
theorem narrow_a (ha : 0 < a) (ht : 0 < t) (hb : 0 < b)
    (hB : 0 ≤ B) (hB' : B ≤ 1) (hL : 0 ≤ L)
    (hbox : L^3 ≤ t^2*b*a) (hs : a^3 ≤ η*t*b^2*a^2) :
    a ≤ η*t*b^2 ∧ (B*L)^3 ≤ η*t^3*b^3 := by
  have he : a ≤ η*t*b^2 := by
    exact le_of_mul_le_mul_right (by linarith only [hs] : a*a^2 ≤ η*t*b^2*a^2)
      (by positivity : 0 < a^2)
  refine ⟨he,?_⟩
  calc
    _ ≤ L^3 := pow_le_pow_left₀ (by positivity) (mul_le_of_le_one_left hL hB') 3
    _ ≤ _ := hbox.trans (by linarith only [mul_le_mul_of_nonneg_left he (by positivity : 0 ≤ t^2*b)])

theorem narrow_e (he : 0 < e) (hB' : B ≤ 1)
    (hbox : L^3 = e^2*B^2) (hw : L^3 ≤ t^2*b*e) :
    (B*L)^3 ≤ t^4*b^2 := by
  have hu : e*B^2 ≤ t^2*b :=
    le_of_mul_le_mul_right (by linarith only [hbox,hw] : e*B^2*e ≤ t^2*b*e) he
  rw [mul_pow,hbox]
  calc
    _ = B * (e*B^2)^2 := by ring
    _ ≤ (e*B^2)^2 := mul_le_of_le_one_left (sq_nonneg _) hB'
    _ ≤ (t^2*b)^2 := pow_le_pow_left₀ (by positivity) hu 2
    _ = _ := by ring

end
end EpsNets3D.Transversals.Staircase
