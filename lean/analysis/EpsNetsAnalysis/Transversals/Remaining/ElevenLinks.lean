module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenRidge

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

theorem Hull.ridge_card (g : Hull v) (e : Face v S) (n : S.card = 3) :
    (links v S).card = 2 := by
  obtain ⟨i,hi,j,hj,ne⟩ := e.two g n.le
  have eq : links v S = {j,i} := by
    ext k
    simp only [mem_insert,mem_singleton]
    constructor
    · intro hk
      by_contra! hh
      exact g.ridge n hj hi hk ne (Ne.symm hh.1) (Ne.symm hh.2)
    rintro (rfl|rfl) <;> assumption
  rw [eq,card_insert_of_notMem (by simp [ne]),card_singleton]

theorem Hull.polygon_bounds (g : Hull v) (e : Face v S) (n : S.card = 2) :
    3 ≤ (links v S).card ∧ (links v S).card ≤ 9 := by
  constructor
  · obtain ⟨x,hx⟩ := e.more g (by omega)
    obtain ⟨nx,u⟩ := mem_links.mp hx
    have a : (insert x S).card = 3 := by rw [card_insert_of_notMem nx,n]
    have sub : insert x (links v (insert x S)) ⊆ links v S := by
      intro y h
      rcases mem_insert.mp h with rfl|l
      · exact hx
      obtain ⟨h0,h1⟩ := mem_links.mp l
      refine mem_links.mpr ⟨fun k => h0 (mem_insert_of_mem k),h1.sub g ?_ ?_⟩
      · rw [card_insert_of_notMem h0,a];decide
      exact insert_subset_insert _ (subset_insert _ _)
    have u0 := card_le_card sub
    rw [card_insert_of_notMem (by simp),g.ridge_card u a] at u0
    exact u0
  have sub : links v S ⊆ Sᶜ := fun _ t => mem_compl.mpr (mem_links.mp t).1
  have b := card_le_card sub
  rw [card_compl,g.count,n] at b
  exact b

theorem Hull.someEdge (g : Hull v) : ∃ S : Finset I, S.card = 2 ∧ Face v S := by
  have ne : 0 < Fintype.card I := by rw [g.count];decide
  obtain ⟨x⟩ := Fintype.card_pos_iff.mp ne
  obtain ⟨y,hy⟩ := (g.vertex x).more g (by simp)
  obtain ⟨h,e⟩ := mem_links.mp hy
  exact ⟨_,by rw [card_insert_of_notMem h,card_singleton],e⟩

theorem Hull.maxEdge (g : Hull v) :
    ∃ S : Finset I, S.card = 2 ∧ Face v S ∧ 3 ≤ (links v S).card ∧ (links v S).card ≤ 9 ∧
    ∀ T : Finset I, T.card = 2 → Face v T → (links v T).card ≤ (links v S).card := by
  let edges := univ.filter (fun E : Finset I => E.card = 2 ∧ Face v E)
  obtain ⟨E,c,e⟩ := g.someEdge
  obtain ⟨F,hf,hm⟩ := edges.exists_max_image (fun T => (links v T).card)
    ⟨E,mem_filter.mpr ⟨mem_univ _,c,e⟩⟩
  obtain ⟨b,w⟩ := (mem_filter.mp hf).2
  have h := g.polygon_bounds w b
  exact ⟨F,b,w,h.1,h.2,fun T t r => hm T (mem_filter.mpr ⟨mem_univ _,t,r⟩)⟩

end
end EpsNets3D.Transversals.Eleven
