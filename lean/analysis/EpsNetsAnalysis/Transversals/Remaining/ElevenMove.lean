module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenRidge

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

omit [Fintype I] in
theorem Face.normal (e : Face v F) (hx : x ∉ F) :
    ∃ a, Exposes v a F ∧ val v a x = -1 := by
  obtain ⟨a,h⟩ := e
  have n := h.2 x hx
  have p : 0 < -1 / val v a x := div_pos_of_neg_of_neg (by norm_num) n
  refine ⟨(-1/val v a x) • a,⟨fun _ k => ?_,fun i k => ?_⟩,?_⟩
  · rw [val_smul,h.1 _ k,mul_zero]
  · rw [val_smul]; exact mul_neg_of_pos_of_neg p (h.2 _ k)
  rw [val_smul,div_mul_cancel₀ _ n.ne]

theorem Hull.pivot (g : Hull v) (n : F.card = 4) (e : Face v F) (hx : x ∈ F) :
    ∃ y, y ∉ F ∧ Face v (insert y (F.erase x)) := by
  have k : (F.erase x).card ≤ 3 := by rw [card_erase_of_mem hx,n]
  have z := e.sub g (by omega) (erase_subset x _)
  obtain ⟨j,hj,ne⟩ := z.another g k (notMem_erase _ _)
  exact ⟨j,fun h => (mem_links.mp hj).1 (mem_erase.mpr ⟨ne,h⟩),(mem_links.mp hj).2⟩

-- 给尚未命名的顶点 x 归一化每个已知面，使该点的分数为 −1。
-- 若所有换面都没有改善第 y 个分数，在 F 的四点和 x 上插值会迫使
-- 暴露 x 的支撑函数在 y 处非负。
theorem Hull.improve (g : Hull v) (n : F.card = 4) (a : Plane)
    (e : Exposes v a F) (hx : x ∉ F) (eq : val v a x = -1) (xy : y ≠ x)
    (p : I → Plane) (q : ∀ i ∈ F, val v (p i) x = -1 ∧ val v (p i) i < 0 ∧
      ∀ j ∈ F, j ≠ i → val v (p i) j = 0) :
    ∃ i ∈ F, val v (p i) y < val v a y := by
  obtain ⟨b,hb⟩ := g.vertex x
  let t (i) := val v b i / val v (p i) i
  have tp (i) (hi : i ∈ F) : 0 < t i := by
    have ix : i ≠ x := fun h => hx (h ▸ hi)
    exact div_pos_of_neg_of_neg (hb.2 i (by simp [ix])) (q i hi).2.1
  have main : b = ∑ i ∈ F, t i • (p i-a) := by
    refine g.unique (S:=insert x F) (by rw [card_insert_of_notMem hx,n]) ?_
    intro i h
    rw [val_sum]
    rcases mem_insert.mp h with rfl|hi
    · rw [hb.1 _ (mem_singleton_self _),Finset.sum_eq_zero]
      intro j hj
      rw [val_smul,val_sub,(q j hj).1,eq,sub_self,mul_zero]
    rw [sum_eq_single_of_mem i hi,val_smul,val_sub,e.1 i hi,sub_zero]
    · exact (div_mul_cancel₀ _ (q i hi).2.1.ne).symm
    intro j hj ne
    rw [val_smul,val_sub,(q j hj).2.2 _ hi (Ne.symm ne),e.1 i hi,sub_self,mul_zero]
  by_contra! h
  have nt := hb.2 y (by simp [xy])
  rw [main,val_sum] at nt
  exact nt.not_ge (sum_nonneg fun i hi => by
    rw [val_smul,val_sub]
    exact mul_nonneg (tp i hi).le (sub_nonneg.mpr (h i hi)))

end
end EpsNets3D.Transversals.Eleven
