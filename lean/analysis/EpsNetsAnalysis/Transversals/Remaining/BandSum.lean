module

public import EpsNetsAnalysis.Transversals.Remaining.BandSigns

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def beta (d e y : ℝ) := (d^2+2*d*y)/e^2
def alpha (d e y : ℝ) := d+y-e*beta d e y
def gamma (K d e m y z : ℝ) := d^2*(d-e)+d*y*(3*d-2*e)+K*y^2-K*z*m*alpha d e y
def defect (K i d e y : ℝ) :=
  K*((d*(2*i+d)+2*(i+d)*y)^2-(d^2+2*d*y)*(2*i+e)^2) -
    4*i^2*(d^2*(d-e)+d*y*(3*d-2*e)+K*y^2)

theorem beta_eq (d e y : ℝ) (he : e ≠ 0) : e^2*beta d e y = d^2+2*d*y := by
  unfold beta;field_simp

theorem alpha_eq (d e y : ℝ) : alpha d e y + e*beta d e y = d+y := by
  unfold alpha;ring

theorem gamma_eq (K d e m y z : ℝ) (he : e ≠ 0) :
    gamma K d e m y z + K*z*m*alpha d e y + e^3*beta d e y = d^3+3*d^2*y+K*y^2 := by
  unfold gamma
  linear_combination e * beta_eq d e y he

def charge (K a m z : ℝ) := K*z^2*a*(m-a)
def lambdaU (K a m z g u : ℝ) := g*a + K*z*a*(m-a)*u
def lambdaO (K a m z g u v : ℝ) :=
  m*g + m*charge K a m z - lambdaU K a m z g u - m*charge K a m z*v
def mix (K a m z g u v X Y U V O : ℝ) :=
  m*g*X + m*charge K a m z*Y - lambdaU K a m z g u * U -
    m*charge K a m z*v*V - lambdaO K a m z g u v * O

theorem sign_mix {K a m z g u v X Y U V O : ℝ}
    (hk : 0 < K) (ha : 0 < a) (hm : a < m) (hz : 0 < z) (hg : 0 < g)
    (hv : 0 < v) (hu : 0 < lambdaU K a m z g u) (ho : 0 < lambdaO K a m z g u v)
    (hx : X < 0) (hy : Y < 0) (lu : 0 ≤ U) (lv : 0 ≤ V) (lo : 0 ≤ O) :
    mix K a m z g u v X Y U V O < 0 := by
  have hp : 0 < m := ha.trans hm
  have hc : 0 < charge K a m z := by unfold charge;have := sub_pos.mpr hm;positivity
  unfold mix
  exact sub_neg_of_lt (lt_of_lt_of_le
    (sub_neg_of_lt (lt_of_lt_of_le (sub_neg_of_lt (lt_of_lt_of_le
      (add_neg (mul_neg_of_pos_of_neg (mul_pos hp hg) hx)
        (mul_neg_of_pos_of_neg (mul_pos hp hc) hy)) (mul_nonneg hu.le lu)))
      (mul_nonneg (mul_pos (mul_pos hp hc) hv).le lv))) (mul_nonneg ho.le lo))

end
end EpsNets3D.Transversals.Bands
