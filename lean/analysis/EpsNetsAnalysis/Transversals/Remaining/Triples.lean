module

public import EpsNetsAnalysis.Transversals.Remaining.Spectrum

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset

-- 三个内部层之外只有两个端点。关闭多余端点不会改变任何内部站点。
theorem restrict (q : Query) (h : 3 ≤ (trace q).card) :
    ∃ r, (trace r).card = 3 ∧ trace r ⊆ trace q := by
  obtain ⟨x,y,z,u,v,w,s,t,rfl⟩ := every_query q
  rw [count] at h
  let n := step u x + step y v + step w z
  have bound : n ≤ 3 := by unfold n step; split_ifs <;> decide
  have old : 3 ≤ step s 0 + n + step t 0 := by unfold n; omega
  have opt : ∃ a b : D, (a = 0 → s = 0) ∧ (b = 0 → t = 0) ∧
      step a 0 + n + step b 0 = 3 := by
    by_cases same : step s 0 + n + step t 0 = 3
    · exact ⟨s,t,id,id,same⟩
    by_cases e : n = 3
    · exact ⟨1,1,by simp,by simp,by simp [step,e]⟩
    have t₁ := old
    unfold step at same t₁
    split_ifs at same t₁ <;> try omega
    exact ⟨0,1,by simp_all,by simp,by simp [step]; omega⟩
  obtain ⟨a,b,ha,hb,l⟩ := opt
  refine ⟨queryOf x y z u v w a b,?_,?_⟩
  · rw [count]
    unfold n at l
    omega
  · rw [images,images]
    apply image_subset_image
    intro k m
    rw [mem_filter] at m ⊢
    refine ⟨m.1,?_⟩
    have r := m.2
    fin_cases k <;> simp [live] at r ⊢ <;> first | assumption | exact ha r | exact hb r

set_option maxRecDepth 8192
set_option maxHeartbeats 1200000

theorem equivalence (S : Finset Label) :
    Hits S ↔ ∀ T ∈ family 3, ∃ i ∈ T, i ∈ S := by
  constructor
  · intro h T m
    obtain ⟨c,q,rfl⟩ := (fam T 3).mp m
    exact h q c.ge
  · intro h q m
    obtain ⟨r,c,s⟩ := restrict q m
    obtain ⟨i,a,b⟩ := h (trace r) ((fam (trace r) 3).mpr ⟨c,r,rfl⟩)
    exact ⟨i,s a,b⟩

theorem triple_optimum :
    (∃ S : Finset Label, (∀ T ∈ family 3, ∃ i ∈ T, i ∈ S) ∧ S.card = 61) ∧
    ∀ S : Finset Label, (∀ T ∈ family 3, ∃ i ∈ T, i ∈ S) → 61 ≤ S.card := by
  simp only [← equivalence]
  exact optimum

end EpsNets3D.Transversals.Ternary
