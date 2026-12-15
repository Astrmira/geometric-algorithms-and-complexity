module

public import EpsNetsAnalysis.NineteenExact

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset


open FiniteBallTables Nineteen

/-- 删除顺序只改变列表次序，十九点的两个最优值落在原始坐标表上。 -/
theorem same_sites : sites (sample 19)=sites full := by
  have g := sample_ok 19 (by decide) (by decide)
  apply eq_of_subset_of_card_le
  · intro p h
    obtain ⟨i,m,rfl⟩ := mem_image.mp h
    exact mem_image.mpr ⟨i,List.mem_toFinset.mpr
      (g.2.2.2.2.1 i (List.mem_toFinset.mp m)),rfl⟩
  rw [nineteen_site_obstruction.1,(integral_optimum 19 (by decide) (by decide)).1]

theorem nineteen_exact :
    let P := sites full
    P.card=19 ∧
    (∃ S,StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (3/19) P S ∧ S.card=14) ∧
    (∀ S,StrongNetAtLeast (ContinuousBall3.contains (F:=ℝ)) (3/19) P S → 14 ≤ S.card) ∧
    (∃ w,FractionalThree P w ∧ ∑ p ∈ P,w p=(19:ℝ)/3) ∧
    (∀ w,FractionalThree P w → (19:ℝ)/3 ≤ ∑ p ∈ P,w p) ∧
    ((14:ℝ)/(19/3)=42/19 ∧ 11/5 < (42:ℝ)/19) := by
  obtain ⟨a,b,c⟩ := integral_optimum 19 (by decide) (by decide)
  obtain ⟨d,e⟩ := fractional_optimum 19 (by decide) (by decide)
  rw [same_sites] at a b c d e
  norm_num at b c d e
  exact ⟨a,⟨_,b⟩,c,d,e,by norm_num⟩

end
end EpsNets3D.Transversals.FiniteScale
