module

public import EpsNetsAnalysis.Transversals.Clones.Witness
public import EpsNetsAnalysis.Transversals.Clones.Lower

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

def left (m : ℝ) := m*(2*m-3)/denom m
def right (m : ℝ) := (3*m-4)/denom m
def same (m : ℝ) := (m-2)/denom m
def splitPair (m : ℝ) := (m^2-2)/(m*denom m)

set_option maxHeartbeats 1600000 in
theorem coefficients (l : 2 ≤ m) :
    Spec m (left m) (right m) (same m) (splitPair m) := by
  have d := positive l
  have m0 : 0 < m := by linarith
  have z : 0 ≤ m-2 := by linarith
  have zz : 0 ≤ (m-2)^2 := by positivity
  have zzz : 0 ≤ (m-2)^3 := by positivity
  have zzzz : 0 ≤ (m-2)^4 := by positivity
  unfold left right same splitPair
  constructor <;> repeat' constructor
  all_goals
    field_simp
    try unfold denom
    linarith only [z,zz,zzz,zzzz]

theorem sum_cost (e : m = Fintype.card I) :
    (∑ i : V I,wt (left m) (right m) i) = value m := by
  rw [total,wt_x,wt_z,←e,value,left,right]
  ring

theorem block_psd (l : 2 ≤ m) (s t : ℝ) :
    0 ≤ (left m+(m-1)*same m-m*(left m)^2)*s^2 +
      2*m*(splitPair m-left m*right m)*s*t + (right m+(m-1)*same m-m*(right m)^2)*t^2 := by
  have d := positive l
  have m0 : 0 < m := by linarith
  have z : 0 ≤ m-2 := by linarith
  have b : 0 ≤ 2*(m-2)/(denom m)^2 *
      (((m-1)^2*s+(m^2-m-1)*t)^2 + denom m*t^2) := by positivity
  apply b.trans_eq
  unfold left right same splitPair
  field_simp
  unfold denom
  ring

end
end EpsNets3D.Transversals.Clone
