module

public import EpsNetsAnalysis.Transversals.Remaining.BandSum

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

structure Good (K i d e m a y z : ℝ) : Prop where
  pos : 0 < z
  g : 0 < gamma K d e m y z
  v : 0 < beta d e y
  u : 0 < lambdaU K a m z (gamma K d e m y z) (alpha d e y)
  o : 0 < lambdaO K a m z (gamma K d e m y z) (alpha d e y) (beta d e y)
  r : 0 < defect K i d e y

theorem good_off {K i d e m a b : ℝ} (hi : 4*i^2 < K*(4*i+d+e))
    (hd : 0 < d) (he : e ≠ 0) (h : e < d) (ha : 0 < a) (hm : a < m) :
    ∀ᶠ z in 𝓝[>] (0:ℝ), Good K i d e m a (z*b) z := by
  have k := mul_pos (sq_pos_of_pos hd) (sub_pos.mpr h)
  have g : ∀ᶠ z in 𝓝[>] (0:ℝ), 0 < gamma K d e m (z*b) z := by
    apply stays_pos
    · unfold gamma alpha beta;fun_prop
    · simpa [gamma] using k
  have v : ∀ᶠ z in 𝓝[>] (0:ℝ), 0 < beta d e (z*b) := by
    apply stays_pos
    · unfold beta;fun_prop
    · simpa [beta] using div_pos (sq_pos_of_pos hd) (sq_pos_of_ne_zero he)
  have u : ∀ᶠ z in 𝓝[>] (0:ℝ),
      0 < lambdaU K a m z (gamma K d e m (z*b) z) (alpha d e (z*b)) := by
    apply stays_pos
    · unfold lambdaU gamma alpha beta;fun_prop
    · simpa [lambdaU,gamma] using mul_pos k ha
  have o : ∀ᶠ z in 𝓝[>] (0:ℝ),
      0 < lambdaO K a m z (gamma K d e m (z*b) z) (alpha d e (z*b)) (beta d e (z*b)) := by
    apply stays_pos
    · unfold lambdaO lambdaU charge gamma alpha beta;fun_prop
    · simp [lambdaO,lambdaU,charge,gamma]
      linarith [mul_pos k (sub_pos.mpr hm)]
  have r : ∀ᶠ z in 𝓝[>] (0:ℝ), 0 < defect K i d e (z*b) := by
    apply stays_pos
    · unfold defect;fun_prop
    · rw [zero_mul]
      unfold defect
      convert mul_pos k (sub_pos.mpr hi) using 1
      ring
  filter_upwards [self_mem_nhdsWithin,g,v,u,o,r] with z z0 a1 a2 a3 a4 a5
  exact ⟨z0,a1,a2,a3,a4,a5⟩

end
end EpsNets3D.Transversals.Bands
