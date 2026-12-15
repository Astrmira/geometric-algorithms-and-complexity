module

public import EpsNetsAnalysis.Transversals.Darboux.Multiplier

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    {A : H →ₗ[ℝ] H} {x z v b : H} {d δ h γ D : ℝ}

def row (A : H →ₗ[ℝ] H) (b z u : H) (t : ℝ) : H :=
  A u - level A b z • u + t • b

def offset (A : H →ₗ[ℝ] H) (b z u : H) (d t : ℝ) : ℝ :=
  inner ℝ b u + t*(d+level A b z)

theorem row_identity (hs : A.IsSymmetric) (u : H) (t : ℝ) :
    inner ℝ (row A b z u t) x + offset A b z u d t =
      inner ℝ (defect A b x) u + t*form A b d x +
          (level A b x-level A b z)*(inner ℝ x u-t) := by
  unfold row offset defect form level
  simp only [inner_add_left,inner_sub_left,real_inner_smul_left]
  rw [hs u x,real_inner_comm (A x) u,real_inner_comm x u]
  ring

theorem row_bound (hs : A.IsSymmetric) (hh : 0 < h)
    (hx : Flat A b d δ h x) (u : H) (hu : ‖u‖ ≤ 1) (t : ℝ) (ht : |t| ≤ 1) :
    |inner ℝ (row A b z u t) x + offset A b z u d t| ≤
    24*δ/h + δ + |level A b x-level A b z| * |inner ℝ x u-t| := by
  have hi : |inner ℝ (defect A b x) u| ≤ 24*δ/h := (abs_real_inner_le_norm (defect A b x) u).trans
    ((mul_le_mul_of_nonneg_left hu (norm_nonneg _)).trans (by
      rw [mul_one]
      exact flat_error hs hh hx))
  have ht' : |t*form A b d x| ≤ δ := by
    rw [abs_mul]
    exact (mul_le_mul_of_nonneg_right ht (abs_nonneg _)).trans (by rw [one_mul]; exact hx.2.1)
  rw [row_identity hs,← abs_mul]
  exact (abs_add_le _ _).trans (add_le_add_left
    ((abs_add_le _ _).trans (add_le_add hi ht')) _)

theorem projected_row (hs : A.IsSymmetric) (hγ : 0 < γ) (hc : γ ≤ 1)
    (hd : γ/2 ≤ D) (hx : Flat A b d δ (γ/8) x)
    (hz : Flat A b d δ (γ/8) z) (hv : Flat A b d δ (γ/8) v)
    (he : ‖v-z‖ = D) (ha : ‖x-z‖ ≤ D) (u : H) (hu : ‖u‖ = 1) :
    |inner ℝ (row A b z u (inner ℝ z u)) x + offset A b z u d (inner ℝ z u)| ≤
      3329*δ/γ := by
  have hδ := (abs_nonneg _).trans hx.2.1
  have hp : 0 < D := by linarith
  have ht := abs_real_inner_le_norm z u
  rw [hz.1,hu,mul_one] at ht
  have hl : |inner ℝ x u-inner ℝ z u| ≤ D := by
    rw [← inner_sub_left]
    exact (abs_real_inner_le_norm _ u).trans (by rw [hu,mul_one]; exact ha)
  refine (row_bound hs (by positivity) hx u hu.le _ ht).trans ?_
  have hm := mul_le_mul (anchored hs (by positivity) hp hx hz hv he) hl
    (abs_nonneg _) (by positivity)
  rw [show (32*δ/D^2+384*δ/(γ/8*D))*D = 32*δ/D+3072*δ/γ by field_simp; ring] at hm
  have hn := div_le_div_of_nonneg_left (by positivity : 0 ≤ 32*δ) (by positivity) hd
  have hj : δ ≤ δ/γ := (le_div_iff₀ hγ).mpr (mul_le_of_le_one_right hδ hc)
  rw [show 32*δ/(γ/2) = 64*(δ/γ) by ring] at hn
  rw [show 24*δ/(γ/8) = 192*(δ/γ) by ring,show 3329*δ/γ = 3329*(δ/γ) by ring]
  rw [show 3072*δ/γ = 3072*(δ/γ) by ring] at hm
  linarith only [hm,hn,hj]

-- 只用空间行和锚点上的仿射值恢复平方项以外的余量，免去矩阵范数常数。
theorem reconstruct (hu : ‖x‖ = 1) :
    form A b d x - (d+level A b z)*(1-inner ℝ z x)^2 =
      inner ℝ (row A b z x (inner ℝ z x)) x +
      (2-inner ℝ z x)*offset A b z x d (inner ℝ z x) := by
  unfold row offset form
  rw [inner_add_left,inner_sub_left,real_inner_smul_left,real_inner_smul_left,
    real_inner_self_eq_norm_sq,hu]
  ring

end
end EpsNets3D.Transversals.Darboux
