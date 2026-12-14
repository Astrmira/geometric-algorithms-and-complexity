module

public import EpsNetsAnalysis.Transversals.Remaining.Centres
public import EpsNetsAnalysis.Transversals.Remaining.Triples
public import EpsNetsAnalysis.Transversals.Remaining.Exact87

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open RadonGrid FiniteBallTables Finset
open scoped Classical

noncomputable def integerSite (i : Label) := embed (getPt3D grid (rank i))

theorem in_range (i : Label) : rank i < grid.length := by rw [roster.2.1]; exact rank_lt i

theorem different : Function.Injective integerSite := by
  intro i j e
  unfold integerSite at e
  rw [Packed.get_eq (in_range i),Packed.get_eq (in_range j)] at e
  exact rank_inj (roster.1.getElem_inj_iff.mp (embed_injective e))

theorem image : Finset.univ.image integerSite = sites grid := by
  apply eq_of_subset_of_card_le
  · intro x hx
    obtain ⟨i,_,rfl⟩ := mem_image.mp hx
    refine mem_image.mpr ⟨_,List.mem_toFinset.mpr ?_,rfl⟩
    rw [Packed.get_eq (in_range i)]
    exact List.getElem_mem _
  · rw [RadonGrid.card,card_image_of_injective _ different,card_univ]
    exact (PrefixTable.sizes 4 3).1.ge

set_option maxRecDepth 8192 in
theorem realized {T : Finset Label} (m : T ∈ family 3) :
    ∃ B : ContinuousBall3 ℝ, ∀ i : Label, B.contains (integerSite i) ↔ i ∈ T := by
  have s : stamp T ∈ (sorted 3).toFinset := by
    rw [sigs]
    exact mem_image_of_mem _ m
  rw [List.mem_toFinset,← certified.2.2] at s
  obtain ⟨b,mb,eb⟩ := List.mem_map.mp s
  have hb : Packed.smallBall b :=
    of_decide_eq_true (List.all_eq_true.mp certified.2.1 b mb)
  have hp : ∀ p ∈ grid, Packed.smallPoint p :=
    fun p h => of_decide_eq_true (List.all_eq_true.mp certified.1 p h)
  refine ⟨scaledToContinuousBall (F := ℝ) b hb.1 hb.2.2.2.2.2.1,fun i => ?_⟩
  have ht : (scaledToContinuousBall (F := ℝ) b hb.1 hb.2.2.2.2.2.1).contains (integerSite i)
      ↔ inside b (getPt3D grid (rank i)) = true := scaledToContinuousBall_iff _ _ _ _
  rw [ht,← Packed.bit hp hb (in_range i),eb,read_label]

-- 三元表和全体开球使用同一组站点。此处不假定所有四元迹都在小整数模型上实现。
set_option maxRecDepth 8192 in
theorem comparison :
    (family 3).card = 621 ∧
    (Finset.univ.image integerSite = sites grid) ∧
    (∀ T ∈ family 3, ∃ B : ContinuousBall3 ℝ, ∀ i : Label,
      B.contains (integerSite i) ↔ i ∈ T) ∧
    (∃ S : Finset Label, (∀ T ∈ family 3, ∃ i ∈ T, i ∈ S) ∧ S.card = 61) ∧
    (∀ S : Finset Label, (∀ T ∈ family 3, ∃ i ∈ T, i ∈ S) → 61 ≤ S.card) ∧
    (sites grid).card = 135 ∧
    (∃ A, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites grid) A ∧
      A.card = 87) ∧
    (∀ A, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (1/45) (sites grid) A →
      87 ≤ A.card) :=
  ⟨trace_counts.1,image,fun _ m => realized m,triple_optimum.1,triple_optimum.2,
    RadonGrid.optimum⟩

end EpsNets3D.Transversals.Ternary
