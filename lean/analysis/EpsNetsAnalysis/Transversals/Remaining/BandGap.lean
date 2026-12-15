module

public import EpsNetsAnalysis.Transversals.Remaining.BandJet

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def sqY (i : ℝ) (p : Pt) := (p.2.1-i^2)^2

theorem sqY_exp (K i d y : ℝ) : sqY i (site K (i+d) y) = (d*(2*i+d)+2*(i+d)*y)^2 := by
  simp only [sqY,site];ring

theorem sqY_single (K i y : ℝ) : sqY i (site K i y) = (2*i*y)^2 := by
  simp only [sqY,site];ring

theorem compare_sqY (K i d e m a y z : ℝ) (he : e ≠ 0) :
    compareSites K i d e m a y z (q 0) = compareSites K i d e m a y z (sqY i) := by
  let L : Form := ⟨0,2*i^2,0,-i^4⟩
  have h : q 0 = fun p => sqY i p + L.atPt p := by
    funext p; simp [sqY,q,L,Form.atPt];ring
  rw [h,compare_add,compare_form _ _ _ _ _ _ _ _ he,add_zero]

set_option maxHeartbeats 1400000 in
theorem compare_zero (K i d e m a y z : ℝ) (he : e ≠ 0) :
    compareSites K i d e m a y z (q 0) = m*z^2*a*(m-a)*defect K i d e y := by
  rw [compare_sqY _ _ _ _ _ _ _ _ he]
  unfold compareSites mix
  rw [sqY_exp K i d y,sqY_exp K i e 0,sqY_single,sqY_single,sqY_single]
  unfold lambdaU charge gamma defect
  linear_combination -m*K*z^2*a*(m-a)*(2*i+e)^2 * beta_eq d e y he

theorem defect_base (K i d e : ℝ) :
    defect K i d e 0 = d^2*(d-e)*(K*(4*i+d+e)-4*i^2) := by
  unfold defect;ring
theorem defect_diag (K i d y : ℝ) :
    defect K i d d y = y*(d^2*(2*K*(2*i+d)-4*i^2) + 4*K*d*(2*i+d)*y) := by
  unfold defect;ring

end
end EpsNets3D.Transversals.Bands
