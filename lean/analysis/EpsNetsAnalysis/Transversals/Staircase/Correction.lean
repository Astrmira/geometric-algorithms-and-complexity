module

public import EpsNetsAnalysis.Transversals.Moduli.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

-- 横向残差修正中保留二次项。该式适用于任意实参数。
theorem correction (B p q d t y z f : ℝ) (root : B+p*f+d*t*f^2 = 0) :
    p^2 - 4*d*t*B = (p+2*d*t*f)^2 ∧
    (p + d*t*(y+f))*(y-f) = (B+p*y+q*z+d*t*(y^2+z^2))-q*z-d*t*z^2 ∧
    B+p*y+q*z+d*t*f^2 = (B+p*y+q*z+d*t*(y^2+z^2))-d*t*(z^2+(y+f)*(y-f)) := by
  have hh : B = -p*f-d*t*f^2 := by linarith only [root]
  rw [hh]
  constructor
  · ring
  constructor <;> ring

-- 核对有理化后的根公式，允许分母中根号前的符号随 p 改变。
theorem small_root {B p a r : ℝ} (hs : r^2=p^2-4*a*B) (hd : p+r ≠ 0) :
    B + p*(-2*B/(p+r)) + a*(-2*B/(p+r))^2 = 0 := by
  field_simp
  linarith only [congrArg (fun x => B*x) hs]

theorem correction_scale {s h u z L : ℝ}
    (hs : 0 < s) (hu : 0 < u) (hz : 0 ≤ z) (hz' : z ≤ u)
    (hl : s^3 ≤ L*u) (hh : u ≤ h) (hv : u*z ≤ h*s^2) :
    s*z^2 ≤ h^2*L ∧ u^2*z ≤ h^2*s^2 := by
  have hp : 0 ≤ h := hu.le.trans hh
  have hb : u^2*z ≤ h^2*s^2 := by
    calc
      _ = u*(u*z) := by ring
      _ ≤ h*(h*s^2) := mul_le_mul hh hv (by positivity) hp
      _ = _ := by ring
  refine ⟨?_,hb⟩
  have hx : u*z^2 ≤ h^2*s^2 := by
    calc
      _ = z*(u*z) := by ring
      _ ≤ u*(u*z) := mul_le_mul_of_nonneg_right hz' (by positivity)
      _ = u^2*z := by ring
      _ ≤ _ := hb
  apply le_of_mul_le_mul_right _ hu
  linarith only [mul_le_mul_of_nonneg_left hx hs.le,mul_le_mul_of_nonneg_left hl (sq_nonneg h)]

-- 直纹投影只需离散一个带符号位移，切向误差不影响它。
theorem signed_projection (p q y z r t : ℝ) (hu : p^2+q^2 = 1) :
    p*(y-q*t+r*p)+q*(z+p*t+r*q) = p*y+q*z+r ∧
    ((y-q*t+r*p)-(y-q*t))^2+((z+p*t+r*q)-(z+p*t))^2 = r^2 := by
  constructor
  · linarith only [congrArg (fun u => r*u) hu]
  linarith only [congrArg (fun u => r^2*u) hu]

end
end EpsNets3D.Transversals.Staircase
