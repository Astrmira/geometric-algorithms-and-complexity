module

public import EpsNetsAnalysis.Transversals.Proof17.DepthRoot

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Real
variable {n y j l c z : ℝ}

theorem level_slack (e : 1 ≤ n) (a : 0 ≤ j) (b : j ≤ n/8) (k : 0 ≤ l) (u : l ≤ n/4)
    (h : 2/3*j^3-10*j^2+M n j/2-j*n*(n-1)/2 ≤ 3/2*M n l-l*n*(n-1)/2) :
    B n l ≤ G n j + 5*n^2 := by
  have t : 0 < n := by linarith
  have x : 4*j ≤ 6*n*j := by nlinarith
  have y : 66*j^2 ≤ 2*n^2 := by nlinarith [pow_le_pow_left₀ a b 2]
  have z : 12*n*l ≤ 3*n^2 := by nlinarith
  unfold B G
  unfold M at h
  linarith only [h,x,y,z,sq_nonneg l,k]

theorem B_slack (a : 0 ≤ l) (b : l ≤ y) (h : y ≤ n/4) (k : y ≤ l+1) :
    B n y ≤ B n l + 5*n^2 := by
  have t : 0 ≤ n := by linarith
  have u : 0 ≤ y := a.trans b
  have v : 3*n^2 - 9*n*(y+l) + 6*(y^2+l*y+l^2) ≤ 5*n^2 := by
    have r := pow_le_pow_left₀ u h 2
    have g := pow_le_pow_left₀ a b 2
    nlinarith [mul_le_mul_of_nonneg_right b u,mul_nonneg t (add_nonneg u a)]
  have q := mul_le_mul_of_nonneg_left v (sub_nonneg.mpr b)
  have w := mul_le_mul_of_nonneg_right (show y-l ≤ 1 by linarith) (sq_nonneg n)
  unfold B
  linarith only [q,w]

theorem G_growth (a : 0 ≤ j) (b : j ≤ z) (h : z ≤ n/8) :
    2*(z-j)*n^2 ≤ G n z - G n j := by
  have t : 0 ≤ n := by linarith
  have u := a.trans b
  have w : 2*n^2 ≤ 3*n^2 - 3*(z+j)*n - 2*(z^2+z*j+j^2) := by
    nlinarith [pow_le_pow_left₀ u h 2,pow_le_pow_left₀ a b 2,
      mul_le_mul_of_nonneg_left b u,mul_le_mul_of_nonneg_right (show z+j ≤ n/4 by linarith) t]
  have r := mul_le_mul_of_nonneg_left w (sub_nonneg.mpr b)
  unfold G
  linarith only [r]

theorem comparison (e : 1 ≤ n) (r : Constant c) (a : 0 ≤ j) (p : 0 ≤ l)
    (b : l ≤ beta*n) (k : beta*n ≤ l+1)
    (h : 2/3*j^3-10*j^2+M n j/2-j*n*(n-1)/2 ≤ 3/2*M n l-l*n*(n-1)/2) :
    c*n-5 ≤ j := by
  by_contra! u
  have t : 0 < n := by linarith
  have z : c*n ≤ n/8 := by nlinarith [r.2.1]
  have y : beta*n ≤ n/4 := by nlinarith [beta_range.2]
  have d := level_slack e a (by linarith) p (b.trans y) h
  have g := G_growth a (by linarith : j ≤ c*n) z
  rw [balanced r] at g
  have w := mul_lt_mul_of_pos_right u (sq_pos_of_pos t)
  linarith only [w,g,d,B_slack p b y k]

end
end EpsNets3D.Transversals.Records.PairDepth
