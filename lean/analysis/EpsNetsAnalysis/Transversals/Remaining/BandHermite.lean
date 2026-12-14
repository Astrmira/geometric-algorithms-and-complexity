module

public import EpsNetsAnalysis.Transversals.Remaining.BandSites

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

def quart (i j : ℝ) : Form := ⟨-2*i*j*(i+j),i^2+4*i*j+j^2,-2*(i+j),i^2*j^2⟩
def coeff (K i j : ℝ) := 2*K*(i+j)-4*i^2
def deriv (i j : ℝ) : Form := sm ((i-j)^2)⁻¹ ⟨2*i*j+j^2,-(i+2*j),1,-i*j^2⟩
def knot (i j : ℝ) : Form := sm (i-j)⁻¹ ⟨1,0,0,-j⟩
def bump (K i j l u d : ℝ) : Form :=
  plus (sm (d * coeff K i j * (l+u)) (deriv i j))
    (sm (d^2 * coeff K i j * peak0 l u) (knot i j))
where peak0 (l u : ℝ) := (-l+1/2)*(u+1/2)

def cut (K i j l u v w d : ℝ) :=
  plus (quart i j) (plus (bump K i j l u d) (bump K j i v w d))

theorem cut_swap (K i j l u v w d : ℝ) :
    cut K i j l u v w d = cut K j i v w l u d := by
  simp [cut,plus,quart]
  refine ⟨?_,?_,?_,?_⟩ <;> ring

theorem val_curve (K i j k : ℝ) :
    value 0 (quart i j) (site K k 0) = (k-i)^2*(k-j)^2 := by
  simp [value,quart,Form.atPt,q,site];ring

theorem val_contact (K i j a : ℝ) :
    value 0 (quart i j) (site K i a) = -coeff K i j * a^2 := by
  simp [value,quart,Form.atPt,q,site,coeff];ring

theorem deriv_self (K i j a : ℝ) (h : i ≠ j) :
    (deriv i j).atPt (site K i a) = a + K*a^2/(i-j)^2 := by
  rw [deriv,sm_apply]
  simp only [Form.atPt,site]
  have := sub_ne_zero.mpr h
  field_simp;ring

theorem deriv_other (K i j a : ℝ) :
    (deriv j i).atPt (site K i a) = K*a^2/(j-i)^2 := by
  rw [deriv,sm_apply]
  simp only [Form.atPt,site,div_eq_mul_inv]
  ring

theorem knot_self (K i j a : ℝ) (h : i ≠ j) :
    (knot i j).atPt (site K i a) = 1 + a/(i-j) := by
  rw [knot,sm_apply]
  simp only [Form.atPt,site]
  have := sub_ne_zero.mpr h
  field_simp;ring

theorem knot_other (K i j a : ℝ) :
    (knot j i).atPt (site K i a) = a/(j-i) := by
  rw [knot,sm_apply]
  simp only [Form.atPt,site,div_eq_mul_inv]
  ring

end
end EpsNets3D.Transversals.Bands
