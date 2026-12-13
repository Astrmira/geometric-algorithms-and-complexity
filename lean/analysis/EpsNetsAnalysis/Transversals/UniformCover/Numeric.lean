module

public import EpsNetsAnalysis.Transversals.UniformCover.Lower

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

def crossing (u : ℝ) := u^2-u+1

theorem cross_pos (e : 2 ≤ u) : 0 < crossing u := by unfold crossing;nlinarith

theorem numeric_sa (e : 2 ≤ u) (c : u < n) (g : (n-1)*x ≤ u*y)
    (h : (n-1)*(n-x) ≤ (u-1)*((n-1)*x-y)) : u*n/crossing u ≤ x := by
  rw [div_le_iff₀ (cross_pos e)]
  apply le_of_mul_le_mul_left _ (show 0 < n-1 by linarith)
  unfold crossing
  linarith only [mul_le_mul_of_nonneg_left g (by linarith : 0 ≤ u-1),
    mul_le_mul_of_nonneg_left h (by linarith : 0 ≤ u)]

theorem numeric_sdp (e : 2 ≤ u) (c : u < n) (v : x^2 ≤ x+y)
    (h : (n-1)*(n-x) ≤ (u-1)*((n-1)*x-y)) : (n-1)/(u-1) ≤ x := by
  rw [div_le_iff₀ (by linarith : 0 < u-1)]
  rcases lt_or_ge x n with a|a
  · apply le_of_mul_le_mul_left _ (sub_pos.mpr a)
    linarith only [h,mul_le_mul_of_nonneg_left v (by linarith : 0 ≤ u-1)]
  nlinarith

theorem sa_lower (e : 2 ≤ k) (c : k < Fintype.card I) (f : SA (Complete I k) w Y) :
    k*(Fintype.card I:ℝ)/crossing k ≤ ∑ i,w i := by
  obtain ⟨g,h⟩ := bounds e c f rfl rfl rfl
  exact numeric_sa (by exact_mod_cast e) (by exact_mod_cast c) g h

theorem sdp_lower (e : 2 ≤ k) (c : k < Fintype.card I)
    (f : SA (Complete I k) w Y) (m : PSD w Y) :
    ((Fintype.card I:ℝ)-1)/(k-1:ℝ) ≤ ∑ i,w i := by
  exact numeric_sdp (by exact_mod_cast e) (by exact_mod_cast c)
    (variance f m) (bounds e c f rfl rfl rfl).2

end
end EpsNets3D.Transversals.Uniform
