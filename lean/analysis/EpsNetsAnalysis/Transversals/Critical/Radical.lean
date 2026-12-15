module

public import EpsNetsAnalysis.Transversals.Curvature.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Critical
noncomputable section
open scoped Classical
open Finset Real

variable {t i μ δ m v : ℝ}

def radical (t i v : ℝ) := √(v/t+(1/i)^2)

def Q (μ δ t i v : ℝ) :=
  μ/2*v^2+δ*t^2*(radical t i v-1/i-i*v/(2*t))

def Q₁ (μ δ t i v : ℝ) := μ*v+δ*t/2*(1/radical t i v-i)
def Q₂ (μ δ t i v : ℝ) := μ-δ/(4*radical t i v^3)
def Q₃ (δ t i v : ℝ) := 3*δ/(8*t*radical t i v^5)

theorem initial (hi : 0 < i) : Q μ δ t i 0 = 0 ∧ Q₁ μ δ t i 0 = 0 := by
  have h : radical t i 0 = 1/i := by simp [radical,sqrt_sq hi.le]
  simp [Q,Q₁,h]

theorem lower (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    1/i ≤ radical t i v := by
  calc
    _ = √((1/i)^2) := (sqrt_sq (by positivity)).symm
    _ ≤ _ := sqrt_le_sqrt (le_add_of_nonneg_left (by positivity : 0 ≤ v/t))

theorem rad_diff (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    HasDerivAt (radical t i) (1/(2*t*radical t i v)) v := by
  have h : 0 < v/t+(1/i)^2 := by positivity
  have k : 0 < radical t i v := sqrt_pos_of_pos h
  convert! (((hasDerivAt_id' v).div_const t).add_const ((1/i)^2)).sqrt h.ne' using 1
  unfold radical at *
  field_simp

theorem Q_diff (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    HasDerivAt (Q μ δ t i) (Q₁ μ δ t i v) v := by
  have h := hasDerivAt_id' v
  have hr := ((rad_diff ht hi hv).sub_const (1/i)).sub ((h.const_mul i).div_const (2*t))
  convert! ((h.pow 2).const_mul (μ/2)).add (hr.const_mul (δ*t^2)) using 1
  have hk : 0 < radical t i v := lt_of_lt_of_le (by positivity) (lower ht hi hv)
  unfold Q₁
  field_simp
  ring

theorem Q₁_diff (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    HasDerivAt (Q₁ μ δ t i) (Q₂ μ δ t i v) v := by
  have hk : 0 < radical t i v := lt_of_lt_of_le (by positivity) (lower ht hi hv)
  have hr := ((hasDerivAt_const v (1:ℝ)).div (rad_diff ht hi hv) hk.ne').sub_const i
  convert! ((hasDerivAt_id' v).const_mul μ).add (hr.const_mul (δ*t/2)) using 1
  unfold Q₂
  field_simp
  ring

theorem Q₂_diff (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    HasDerivAt (Q₂ μ δ t i) (Q₃ δ t i v) v := by
  have hk : 0 < radical t i v := lt_of_lt_of_le (by positivity) (lower ht hi hv)
  have hr := ((rad_diff ht hi hv).pow 3).const_mul (4:ℝ)
  convert! ((hasDerivAt_const v δ).div hr (by simp only [Pi.pow_apply]; positivity)).const_sub μ using 1
  unfold Q₃
  simp only [Pi.pow_apply]
  field_simp
  ring

theorem polynomial_chart (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    let r := radical t i v
    v = t*(r^2-(1/i)^2) ∧ Q μ δ t i v =
      t^2*(μ/2*(r^2-(1/i)^2)^2+δ*(r-1/i-i/2*(r^2-(1/i)^2))) := by
  have h : radical t i v^2 = v/t+(1/i)^2 := sq_sqrt (by positivity)
  dsimp only [Q]
  rw [h]
  constructor <;> field_simp <;> ring

end
end EpsNets3D.Transversals.Critical
