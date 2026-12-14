module

public import EpsNetsAnalysis.Transversals.Remaining.TotalScore
public import EpsNetsAnalysis.Transversals.Remaining.Saturated
public import EpsNetsAnalysis.Transversals.Remaining.ChainGirth

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

def cellsPer (g : ℕ) := 24*(6*g+1)
def totalPer (g : ℕ) := 48+144*g+(12*sheets g+3)*cellsPer g
def targetPer (g : ℕ) := 8*sheets g*cellsPer g + 432*g+84

def baseline (g : ℕ) : ℚ := 24/(totalPer g:ℚ)
def easyRatio (g : ℕ) : ℚ := (2*(cellsPer g:ℚ))/(totalPer g:ℚ)
def hardRatio (g : ℕ) : ℚ := (190*(cellsPer g:ℚ)+12)/(95*totalPer g)
def massRatio (g : ℕ) : ℚ := (targetPer g:ℚ)/(totalPer g:ℚ)

theorem total_pos (g : ℕ) : 0 < totalPer g := by unfold totalPer; positivity

theorem target_bounds (g : ℕ) : 0 < targetPer g ∧ targetPer g < totalPer g := by
  unfold targetPer totalPer cellsPer
  constructor
  · positivity
  linarith only [Nat.zero_le (sheets g*g),Nat.zero_le (sheets g),Nat.zero_le g]

theorem ratio_bounds (g : ℕ) :
    0 < baseline g ∧ baseline g < easyRatio g ∧ easyRatio g < hardRatio g ∧
      hardRatio g < 1 ∧ 0 < massRatio g ∧ massRatio g < 1 := by
  have y : 0 < (totalPer g:ℚ) := by exact_mod_cast total_pos g
  have z : 0 < (targetPer g:ℚ) := by exact_mod_cast (target_bounds g).1
  have w : (targetPer g:ℚ) < (totalPer g:ℚ) := by exact_mod_cast (target_bounds g).2
  unfold baseline easyRatio hardRatio massRatio
  refine ⟨by positivity,?_,?_,?_,by positivity,?_⟩
  · apply (div_lt_div_iff_of_pos_right y).mpr
    have e : 24 ≤ cellsPer g := by unfold cellsPer;omega
    exact_mod_cast (show 24 < 2*cellsPer g by omega)
  · field_simp;linarith
  · rw [div_lt_one (by positivity)]
    have a : 190*cellsPer g+12 < 95*totalPer g := by
      unfold totalPer
      linarith only [Nat.zero_le (sheets g*cellsPer g),Nat.zero_le (cellsPer g),Nat.zero_le g]
    exact_mod_cast a
  exact (div_lt_one y).mpr w

theorem threshold_int (g h : ℕ) :
    massRatio g * ((totalPer g*h:ℕ):ℚ) = (targetPer g*h:ℕ) := by
  have y : 0 < (totalPer g:ℚ) := by exact_mod_cast total_pos g
  unfold massRatio
  push_cast
  field_simp

end
end EpsNets3D.Transversals.LongGap
