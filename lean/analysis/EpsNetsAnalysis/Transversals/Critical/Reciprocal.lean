module

public import EpsNetsAnalysis.Transversals.Critical.Radical

@[expose] public section

namespace EpsNets3D.Transversals.Critical
noncomputable section
open scoped Classical
open Finset

variable {t i μ δ m v : ℝ}

variable {l : ℝ}

def axis (μ δ t i l v : ℝ) := v + Q μ δ t i v/l
def rate (μ δ t i l v : ℝ) := 1 + Q₁ μ δ t i v/l

theorem budget (hi : 0 < i) (hv : 0 ≤ v) (hm : m/2 + 1/(4*i) ≤ μ) :
    m/2 ≤ Q₂ μ (1/i^4) (1/i^8) i v ∧ Q₂ μ (1/i^4) (1/i^8) i v ≤ μ ∧
    0 ≤ Q₃ (1/i^4) (1/i^8) i v ∧ Q₃ (1/i^4) (1/i^8) i v ≤ 3*i^9/8 := by
  let t := 1/i^8
  have ht : 0 < t := by unfold t; positivity
  have hr : 1/i ≤ radical (1/i^8) i v := lower ht hi hv
  have hr' := lt_of_lt_of_le (by positivity : 0 < 1/i) hr
  have hu : (1/i^4)/(4*radical (1/i^8) i v^3) ≤ 1/(4*i) := by
    calc
      _ ≤ (1/i^4)/(4*(1/i)^3) :=
        div_le_div_of_nonneg_left (by positivity) (by positivity)
          (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (by positivity) hr 3) (by norm_num))
      _ = _ := by field_simp
  unfold Q₂ Q₃
  refine ⟨by linarith,sub_le_self _ (by positivity),by positivity,?_⟩
  calc
    _ ≤ 3*(1/i^4)/(8*(1/i^8)*(1/i)^5) :=
      div_le_div_of_nonneg_left (by positivity) (by positivity)
        (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (by positivity) hr 5) (by positivity))
    _ = _ := by field_simp

theorem axis_diff (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    HasDerivAt (axis μ δ t i l) (rate μ δ t i l v) v :=
  (hasDerivAt_id' v).add ((Q_diff ht hi hv).div_const l)

theorem rate_diff (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) :
    HasDerivAt (rate μ δ t i l) (Q₂ μ δ t i v/l) v :=
  ((Q₁_diff ht hi hv).div_const l).const_add 1

-- 参数微分后的结果已乘回速度，除去速度即为物理坐标下的二、三阶导数。
theorem second (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) (hl : 0 < l)
    (hp : 0 < rate μ δ t i l v) :
    let p := rate μ δ t i l
    HasDerivAt (fun x => -l/p x) (Q₂ μ δ t i v/(p v)^3*p v) v := by
  dsimp only
  convert! (hasDerivAt_const v (-l)).div (rate_diff ht hi hv) hp.ne' using 1
  field_simp
  ring

theorem third (ht : 0 < t) (hi : 0 < i) (hv : 0 ≤ v) (hl : 0 < l)
    (hp : 0 < rate μ δ t i l v) :
    let p := rate μ δ t i l
    HasDerivAt (fun x => Q₂ μ δ t i x/(p x)^3)
      ((Q₃ δ t i v/(p v)^4-3*(Q₂ μ δ t i v)^2/(l*(p v)^5))*p v) v := by
  dsimp only
  have hd := (rate_diff (μ := μ) (δ := δ) (l := l) ht hi hv).pow 3
  convert! (Q₂_diff (μ := μ) (δ := δ) ht hi hv).div hd (pow_ne_zero 3 hp.ne') using 1
  simp only [Pi.pow_apply]
  field_simp
  ring

theorem derivative_budget {q r u L : ℝ} (hl : 0 < l)
    (hp : 1 ≤ u) (hq : 0 ≤ q) (hm : q ≤ m) (hr : |r| ≤ L) :
    |r/u^4-3*q^2/(l*u^5)| ≤ L+3*m^2/l := by
  refine (abs_sub _ _).trans (add_le_add ?_ ?_)
  · rw [abs_div,abs_of_nonneg (by positivity : 0 ≤ u^4)]
    exact (div_le_self (abs_nonneg _) (one_le_pow₀ hp)).trans hr
  rw [abs_of_nonneg (by positivity : 0 ≤ 3*q^2/(l*u^5)),← div_div]
  exact (div_le_self (by positivity) (one_le_pow₀ hp)).trans
    (div_le_div_of_nonneg_right
      (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ hq hm 2) (by norm_num)) hl.le)

end
end EpsNets3D.Transversals.Critical
