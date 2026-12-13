module

public import EpsNetsAnalysis.Transversals.Clones.Census

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {w : V I → ℝ} {Y : V I → V I → ℝ}

def denom (m : ℝ) := 2*m^3-4*m^2+3*m-2
def value (m : ℝ) := 2*m*(m^2-2)/denom m

theorem positive (e : 2 ≤ m) : 0 < denom m := by
  unfold denom
  nlinarith [mul_nonneg (show 0 ≤ m-2 by linarith) (sq_nonneg m)]

theorem Totals.bound {u v : ℝ} (h : Totals u v a b m) (e : 2 ≤ m) :
    value m ≤ u+v := by
  rw [value,div_le_iff₀ (positive e),denom]
  linarith only [
    mul_le_mul_of_nonneg_left h.u (show 0 ≤ 3*m-4 by linarith),
    mul_le_mul_of_nonneg_left h.t (show 0 ≤ m-2 by linarith),
    mul_le_mul_of_nonneg_left h.missed (show 0 ≤ m*(2*m-3) by nlinarith),
    mul_le_mul_of_nonneg_left h.other (show 0 ≤ 2*(m-1) by linarith)]

theorem lower (e : (2:ℝ) ≤ Fintype.card I) (h : SA (Table I) w Y) :
    value (Fintype.card I) ≤ ∑ i,w i := by
  rw [total]
  exact (totals h rfl).bound e

theorem aggregation_difference (e : 2 ≤ m) :
    m*(m+1)/(m^2-m+1) - value m = m*(m-1)*(m-2)/((m^2-m+1)*denom m) := by
  have z := positive e
  have b : 0 < m^2-m+1 := by nlinarith
  rw [value,div_sub_div _ _ b.ne' z.ne']
  congr 1
  unfold denom
  ring

theorem aggregation_strict (e : 2 < m) : value m < m*(m+1)/(m^2-m+1) := by
  rw [←sub_pos,aggregation_difference e.le]
  have z := positive e.le
  have b : 0 < m^2-m+1 := by nlinarith
  have g : 0 < m-1 := by linarith
  have d : 0 < m-2 := by linarith
  have t : 0 < m := by linarith
  positivity

end
end EpsNets3D.Transversals.Clone
