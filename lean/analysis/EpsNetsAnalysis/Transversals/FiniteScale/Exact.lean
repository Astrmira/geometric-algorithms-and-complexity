module

public import EpsNetsAnalysis.Transversals.FiniteScale.Integral
public import EpsNetsAnalysis.Transversals.FiniteScale.Fraction

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

/-- 五十一点，门槛七。整数上界指定所选坐标，两个下界均量化所有可行解。 -/
theorem fifty_one :
    let P := sites sampleA
    P.card = 51 ∧
    (StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (7/51) P (sites netA) ∧
        (sites netA).card = 18) ∧
    (∀ S, StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (7/51) P S → 18 ≤ S.card) ∧
    FractionValue P 7 (51/7) ∧ (18:ℝ)/(51/7) = 42/17 := by
  obtain ⟨a,b,c,d,e⟩ := sampleA_checked
  refine ⟨(card_sites a).trans b,⟨?_,(card_sites c).trans d⟩,lowerA,?_,by norm_num⟩
  · simpa using from_missed a b (by decide) e fewA
  · simpa using fraction_value a b (by decide) (by decide) verifiedA

/-- 一百一十五点，门槛八。分数下界包含通向第七组单点的六个球。 -/
theorem one_fifteen :
    let P := sites full
    P.card = 115 ∧
    (StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (8/115) P (sites netB) ∧
        (sites netB).card = 36) ∧
    (∀ S, StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (8/115) P S → 36 ≤ S.card) ∧
    FractionValue P 8 (115/8) ∧ (36:ℝ)/(115/8) = 288/115 ∧ (5:ℝ)/2 < 288/115 := by
  obtain ⟨a,b,c,d,e⟩ := sampleB_checked
  refine ⟨(card_sites a).trans b,⟨?_,(card_sites c).trans d⟩,lowerB,?_,by norm_num⟩
  · simpa using from_missed a b (by decide) e fewB
  · simpa using fraction_value a b (by decide) (by decide) verifiedB

end
end EpsNets3D.Transversals.FiniteScale
