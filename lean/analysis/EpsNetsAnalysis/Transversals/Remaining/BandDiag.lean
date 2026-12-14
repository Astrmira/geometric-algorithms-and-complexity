module

public import EpsNetsAnalysis.Transversals.Remaining.BandWeights
public import EpsNetsAnalysis.Transversals.Remaining.BandGap

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

theorem beta_diag (d y : ℝ) (h : 0 < d) : beta d d y = 1 + 2*y/d := by
  unfold beta;field_simp
theorem alpha_diag (d y : ℝ) (h : 0 < d) : alpha d d y = -y := by
  unfold alpha;rw [beta_diag d y h];field_simp;ring
theorem gamma_diag (K d m y z : ℝ) (h : 0 < d) :
    gamma K d d m y z = y * (d^2+K*(y+z*m)) := by
  unfold gamma;rw [alpha_diag d y h];ring
theorem lambdaU_diag (K d m a y z : ℝ) (h : 0 < d) :
    lambdaU K a m z (gamma K d d m y z) (alpha d d y) = a*y*(d^2+K*(y+z*a)) := by
  unfold lambdaU;rw [gamma_diag K d m y z h,alpha_diag d y h];ring
theorem lambdaO_diag (K d m a y z : ℝ) (h : 0 < d) :
    lambdaO K a m z (gamma K d d m y z) (alpha d d y) (beta d d y) =
      (m-a)*y*(d^2+K*(y+z*(m+a))-2*m*K*z^2*a/d) := by
  unfold lambdaO charge
  rw [lambdaU_diag K d m a y z h,gamma_diag K d m y z h,beta_diag d y h]
  ring

theorem good_on {K i d m a b : ℝ} (hi : 4*i^2 < 2*K*(2*i+d))
    (hk : 0 < K) (hd : 0 < d) (ha : 0 < a) (hm : a < m) (hb : 0 < b) :
    ∀ᶠ z in 𝓝[>] (0:ℝ), Good K i d d m a (z*b) z := by
  have p : ∀ᶠ z in 𝓝[>] (0:ℝ), 0 < d^2+K*(z*b+z*(m+a))-2*m*K*z^2*a/d := by
    apply stays_pos
    · fun_prop
    · simpa using sq_pos_of_pos hd
  have im : 0 < 2*i+d := pos_of_mul_pos_right ((by positivity : 0 ≤ 4*i^2).trans_lt hi) (by positivity)
  have hmp := ha.trans hm
  filter_upwards [self_mem_nhdsWithin,p] with z hz r
  change 0 < z at hz
  constructor
  · exact hz
  · rw [gamma_diag _ _ _ _ _ hd];positivity
  · rw [beta_diag _ _ hd];positivity
  · rw [lambdaU_diag _ _ _ _ _ _ hd];positivity
  · rw [lambdaO_diag _ _ _ _ _ _ hd]
    exact mul_pos (mul_pos (sub_pos.mpr hm) (mul_pos hz hb)) r
  · rw [defect_diag]
    exact mul_pos (mul_pos hz hb) (add_pos (mul_pos (sq_pos_of_pos hd) (sub_pos.mpr hi))
      (by positivity))

end
end EpsNets3D.Transversals.Bands
