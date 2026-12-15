module

public import EpsNetsAnalysis.Transversals.Remaining.BandSum

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def compareSites (K i d e m a y z : ℝ) (F : Pt → ℝ) :=
  mix K a m z (gamma K d e m y z) (alpha d e y) (beta d e y)
    (F (site K i (z*a))) (F (site K (i+d) y)) (F (site K i (z*m)))
    (F (site K (i+e) 0)) (F (site K i 0))

theorem compare_add (K i d e m a y z : ℝ) (F G : Pt → ℝ) :
    compareSites K i d e m a y z (fun p => F p + G p) =
    compareSites K i d e m a y z F + compareSites K i d e m a y z G := by
  unfold compareSites mix;ring

def jet (i : ℝ) (L : Form) := L.x + 2*i*L.y+3*i^2*L.z

theorem jet_expansion (K i d y : ℝ) (L : Form) :
    L.atPt (site K (i+d) y) = L.atPt (site K i 0) + (d+y)*jet i L +
      (d^2+2*d*y)*(L.y+3*i*L.z) + (d^3+3*d^2*y+K*y^2)*L.z := by
  simp only [site,Form.atPt,jet];ring

theorem jet_self (K i y : ℝ) (L : Form) :
    L.atPt (site K i y) = L.atPt (site K i 0) + y*jet i L + K*y^2*L.z := by
  simp [jet,Form.atPt,site];ring

set_option maxHeartbeats 1000000 in
theorem compare_form (K i d e m a y z : ℝ) (he : e ≠ 0) (L : Form) :
    compareSites K i d e m a y z L.atPt = 0 := by
  unfold compareSites mix lambdaO lambdaU charge
  rw [jet_expansion K i d y,jet_expansion K i e 0,jet_self K i (z*a),jet_self K i (z*m)]
  linear_combination -m*K*z^2*a*(m-a) * jet i L * alpha_eq d e y -
    m*K*z^2*a*(m-a) * (L.y+3*i*L.z) * beta_eq d e y he -
    m*K*z^2*a*(m-a) * L.z * gamma_eq K d e m y z he

theorem compare_value (K i d e m a y z h : ℝ) (he : e ≠ 0) (L : Form) :
    compareSites K i d e m a y z (value h L) = compareSites K i d e m a y z (q h) := by
  unfold value
  rw [compare_add,compare_form _ _ _ _ _ _ _ _ he,add_zero]

end
end EpsNets3D.Transversals.Bands
