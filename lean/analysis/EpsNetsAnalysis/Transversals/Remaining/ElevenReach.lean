module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenMove

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

-- 编号步骤只需要找到一次跨界换面，无须预先枚举全部边界。
theorem Hull.reach (g : Hull v) (K : Finset I) (hx : x ∉ K)
    (n : S.card = 4) (s : S ⊆ K) (e : Face v S) :
    ∃ T ⊆ K, T.card = 3 ∧ ∃ z, z ∉ K ∧ Face v (insert z T) := by
  let A := univ.filter (fun F : Finset I => F ⊆ K ∧ F.card = 4 ∧ Face v F)
  have a0 : A.Nonempty := ⟨S,mem_filter.mpr ⟨mem_univ _,s,n,e⟩⟩
  obtain ⟨y,hy⟩ := card_pos.mp (show 0 < S.card by omega)
  have yx : y ≠ x := fun h => hx (h ▸ s hy)
  have sel (F) (h : F ∈ A) : ∃ b, Exposes v b F ∧ val v b x = -1 := by
    obtain ⟨f,_,w⟩ := (mem_filter.mp h).2
    exact w.normal (fun k => hx (f k))
  choose! p hp using sel
  obtain ⟨F,hf,hm⟩ := A.exists_min_image (fun F => val v (p F) y) a0
  obtain ⟨f,c,w⟩ := (mem_filter.mp hf).2
  by_contra! h
  have step (i) (hi : i ∈ F) : ∃ G ∈ A, i ∉ G ∧ F.erase i ⊆ G := by
    obtain ⟨j,hj,u⟩ := g.pivot c w hi
    have er : F.erase i ⊆ K := (erase_subset i _).trans f
    have l : (F.erase i).card = 3 := by rw [card_erase_of_mem hi,c]
    have hjk : j ∈ K := by
      by_contra bad
      exact h _ er l j bad u
    have ij : i ≠ j := fun r => hj (r ▸ hi)
    refine ⟨insert j (F.erase i),mem_filter.mpr ⟨mem_univ _,insert_subset hjk er,?_,u⟩,
      by simp [ij],subset_insert _ _⟩
    rw [card_insert_of_notMem (fun k => hj (mem_of_mem_erase k)),l]
  choose! b hb using step
  have d (i) (hi : i ∈ F) := hp _ (hb i hi).1
  obtain ⟨i,hi,lt⟩ := g.improve c (p F) (hp F hf).1 (fun r => hx (f r))
    (hp F hf).2 yx (fun i => p (b i)) (fun i hi =>
      ⟨(d i hi).2,(d i hi).1.2 _ (hb i hi).2.1,fun j hj ne =>
        (d i hi).1.1 _ ((hb i hi).2.2 (mem_erase.mpr ⟨ne,hj⟩))⟩)
  exact lt.not_ge (hm _ (hb i hi).1)

end
end EpsNets3D.Transversals.Eleven
