module

public import EpsNetsAnalysis.Transversals.Darboux.Flat

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    {A : H →ₗ[ℝ] H} {x z v b : H} {d δ h γ D : ℝ}

theorem identity (hs : A.IsSymmetric) (hx : ‖x‖ = 1) (hz : ‖z‖ = 1) :
    (level A b x - level A b z)*‖x-z‖^2/2 =
    form A b d x - form A b d z + inner ℝ (defect A b x) (z-x) -
    inner ℝ (defect A b z) (x-z) := by
  rw [inner_sub_right,inner_sub_right,orthogonal hx,orthogonal hz,
    norm_sub_sq_real,hx,hz]
  unfold defect level form
  simp only [inner_sub_left,inner_add_left,real_inner_smul_left]
  rw [hs x z,real_inner_comm (A z) x,real_inner_comm x z]
  ring

theorem multiplier (hs : A.IsSymmetric) (hh : 0 < h)
    (hx : Flat A b d δ h x) (hz : Flat A b d δ h z) :
    |level A b x - level A b z| *‖x-z‖^2/2 ≤ 2*δ + 48*δ*‖x-z‖/h := by
  have hxz := (abs_real_inner_le_norm (defect A b x) (z-x)).trans
    (mul_le_mul_of_nonneg_right (flat_error hs hh hx) (norm_nonneg _))
  rw [norm_sub_rev z x] at hxz
  have hzx := (abs_real_inner_le_norm (defect A b z) (x-z)).trans
    (mul_le_mul_of_nonneg_right (flat_error hs hh hz) (norm_nonneg _))
  rw [show |level A b x - level A b z| *‖x-z‖^2/2 =
      |(level A b x - level A b z)*‖x-z‖^2/2| from by
      rw [abs_div, abs_mul, abs_of_nonneg (sq_nonneg ‖x-z‖), abs_of_pos (by norm_num : (0:ℝ)<2)],
    identity (b := b) (d := d) hs hx.1 hz.1]
  apply abs_le.mpr
  constructor <;> linarith only [abs_le.mp hxz, abs_le.mp hzx, abs_le.mp hx.2.1,
    abs_le.mp hz.2.1, show 48*δ*‖x-z‖/h = 2*((24*δ/h)*‖x-z‖) by ring]

theorem far_pair (hs : A.IsSymmetric) (hh : 0 < h) (hd : 0 < D)
    (hx : Flat A b d δ h x) (hz : Flat A b d δ h z) (hf : D/2 ≤ ‖x-z‖) :
    |level A b x - level A b z| ≤ 16*δ/D^2 + 192*δ/(h*D) := by
  have hp : 0 < ‖x-z‖ := by linarith
  have hδ := (abs_nonneg _).trans hx.2.1
  calc
    _ ≤ 4*δ/‖x-z‖^2 + 96*δ/(h*‖x-z‖) := by
      apply (mul_le_mul_iff_left₀ (sq_pos_of_pos hp)).mp
      rw [show (4*δ/‖x-z‖^2 + 96*δ/(h*‖x-z‖))*‖x-z‖^2 =
        4*δ + 96*δ*‖x-z‖/h by field_simp]
      linarith only [multiplier hs hh hx hz,
        show 96*δ*‖x-z‖/h = 2*(48*δ*‖x-z‖/h) by ring]
    _ ≤ 4*δ/(D/2)^2 + 96*δ/(h*(D/2)) :=
      add_le_add (div_le_div_of_nonneg_left (by positivity) (by positivity)
        (pow_le_pow_left₀ (by positivity) hf 2))
        (div_le_div_of_nonneg_left (by positivity) (by positivity)
          (mul_le_mul_of_nonneg_left hf hh.le))
    _ = _ := by field_simp; ring

-- 对任意直径端点，先借较远的端点，再沿直径传递。
theorem anchored (hs : A.IsSymmetric) (hh : 0 < h) (hd : 0 < D)
    (hx : Flat A b d δ h x) (hz : Flat A b d δ h z) (hv : Flat A b d δ h v)
    (he : ‖v-z‖ = D) :
    |level A b x - level A b z| ≤ 32*δ/D^2 + 384*δ/(h*D) := by
  have hc : 32*δ/D^2 + 384*δ/(h*D) = 2*(16*δ/D^2 + 192*δ/(h*D)) := by ring
  have hδ := (abs_nonneg _).trans hx.2.1
  rw [hc]
  by_cases hf : D/2 ≤ ‖x-z‖
  · linarith only [far_pair hs hh hd hx hz hf, abs_nonneg (level A b x - level A b z)]
  have hu : D/2 ≤ ‖x-v‖ := by
    have hu := dist_triangle v x z
    simp only [dist_eq_norm] at hu
    rw [he,norm_sub_rev v x] at hu
    linarith
  linarith only [abs_sub_le (level A b x) (level A b v) (level A b z),
    far_pair hs hh hd hx hv hu, far_pair hs hh hd hv hz (by linarith)]

end
end EpsNets3D.Transversals.Darboux
