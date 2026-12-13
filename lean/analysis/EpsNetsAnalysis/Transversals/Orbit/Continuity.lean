module

public import EpsNetsAnalysis.Transversals.Orbit.Axes

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

theorem center_ne (a : 0 < d) : center d ≠ 0 :=
  norm_pos_iff.mp (lt_of_lt_of_le (by norm_num) (center_big a))

theorem c_base (d : ℕ) (x : ℝ) : Continuous (fun δ => base d δ x) := by
  have h : Continuous (fun δ : ℝ => fun i : Fin d => (δ*x)^(i.val+1)) :=
    continuous_pi fun i => by fun_prop
  exact continuous_const.add ((PiLp.continuous_toLp 2 _).comp h)

theorem c_coeffs (d : ℕ) (p : ℝ[X]) : Continuous (coeffs d p) := by
  have h : Continuous (fun δ : ℝ => fun i : Fin d => bend p δ (i.val+1)) :=
    continuous_pi fun i => by unfold bend;fun_prop
  exact (PiLp.continuous_toLp 2 _).comp h

theorem c_denom (d : ℕ) (p : ℝ[X]) : Continuous (denom d p) := by
  unfold denom
  have := c_coeffs d p
  fun_prop

theorem c_source (a : 0 < d) (x : ℝ) : ContinuousAt (fun δ => source d δ x) 0 := by
  have k : ‖base d 0 x‖^2 ≠ 0 := by
    rw [base_zero]
    exact pow_ne_zero 2 (norm_ne_zero_iff.mpr (center_ne a))
  exact (((c_base d x).continuousAt.norm.pow 2).inv₀ k).smul (c_base d x).continuousAt

theorem c_target (g : p.Monic) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) :
    ContinuousAt (target d p) 0 := by
  have k : 2*denom d p 0 ≠ 0 := by rw [den_one g a h];norm_num
  exact ((continuousAt_const.mul (c_denom d p).continuousAt).inv₀ k).smul
    (c_coeffs d p).continuousAt

end
end EpsNets3D.Transversals.Orbit
