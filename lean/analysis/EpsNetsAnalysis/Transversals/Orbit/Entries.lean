module

public import EpsNetsAnalysis.Transversals.Orbit.Axes

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

def sign (P : Prop) (u v : Space d) : Prop :=
  if P then ‖u‖^2 < 2*inner ℝ u v else 2*inner ℝ u v < ‖u‖^2

theorem dual_row (h : p.natDegree ≤ d) (e : 0 < denom d p δ) (x : ℝ) :
    2*inner ℝ (base d δ x) (target d p δ) - 1 =
      δ^p.natDegree*(eval x p-1/2)/denom d p δ := by
  have a : inner ℝ (tail d (δ*x)) (coeffs d p δ) =
      δ^p.natDegree*(eval x p-p.coeff 0) := by
    rw [real_inner_comm,inner_sum]
    exact expansion h δ x
  rw [target,real_inner_smul_right,base,inner_add_left,a]
  field_simp
  unfold denom
  ring

theorem margin {u v : Space d} (e : u ≠ 0) :
    2*inner ℝ (pole u) v - ‖pole u‖^2 = (2*inner ℝ u v-1)/‖u‖^2 := by
  have t := norm_pos_iff.mpr e
  rw [pole,real_inner_smul_left,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity)]
  field_simp

theorem select (h : 2*S.card ≤ d) (e : 0 < denom d (product S) δ) (t : 0 < δ)
    (i : Fin m) (l : base d δ i.val ≠ 0) :
    sign (i ∉ S) (source d δ i.val) (target d (product S) δ) := by
  have r : (product S).natDegree ≤ d := by rwa [degree]
  have b := norm_pos_iff.mpr l
  unfold sign source
  split
  next a =>
    rw [← sub_pos,margin l,dual_row r e]
    have z : 0 < eval (i.val:ℝ) (product S)-1/2 := by linarith [outside a]
    positivity
  next a =>
    have w : i ∈ S := not_not.mp a
    rw [←sub_neg,margin l,dual_row r e,zeros w]
    exact div_neg_of_neg_of_pos
      (div_neg_of_neg_of_pos (mul_neg_of_pos_of_neg (by positivity) (by norm_num)) e)
      (by positivity)

theorem target_sq (g : p.Monic) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) :
    ‖target d p 0‖^2 = 1/4 := by
  rw [←real_inner_self_eq_norm_sq,target,den_one g a h,real_inner_smul_left,real_inner_smul_right,
      axis_pair g g a h]
  norm_num

theorem no_back (g : p.Monic) (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) (x : ℝ) :
    sign False (target d p 0) (source d 0 x) := by
  have v := center_big (by omega : 0 < d)
  rw [sign,ite_eq_right (by simp),target_sq g a h,target,den_one g a h,source,base_zero,pole,
    real_inner_smul_left,real_inner_smul_right,base_axis g a h]
  have : 4 < ‖center d‖^2 := by nlinarith
  field_simp
  linarith

theorem within {q : ℝ[X]} (g : p.Monic) (f : q.Monic)
    (a : 2 ≤ p.natDegree) (h : p.natDegree ≤ d) (c : 2 ≤ q.natDegree) (u : q.natDegree ≤ d) :
    sign (p.natDegree=q.natDegree) (target d p 0) (target d q 0) := by
  rw [sign,target_sq g a h,target,target,den_one g a h,den_one f c u,
    real_inner_smul_left,real_inner_smul_right,axis_pair g f a h]
  split <;> norm_num

end
end EpsNets3D.Transversals.Orbit
