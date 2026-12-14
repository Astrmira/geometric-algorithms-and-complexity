module

public import EpsNetsAnalysis.Transversals.Remaining.CellPages

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {S : Finset (CellE g)} {a : Option Pin} {r : Hole g} {j : Pin}

def onPage (a : Option Pin) (S : Finset (CellE g)) := univ.filter fun r => page a r ∈ S

def printedSet (a : Option Pin) (S : Finset (CellE g)) :=
  (onPage a S).image (fun v => v.val)

theorem printed_card (a : Option Pin) (S : Finset (CellE g)) :
    (printedSet a S).card ≤ S.card :=
  card_image_le.trans (card_le_card_of_injOn (page a) (fun _ m => (mem_filter.mp m).2)
    (page_inj _).injOn)

theorem printed_shared (m : openSlot S (page a r) j) :
    Shared (wire g) (insert (origin g) (printedSet a S)) r.val j := by
  by_cases e : Uses (wire g) (origin g) (wire g r.val j)
  · exact ⟨_,mem_insert_self _ _,r.property.symm,e⟩
  rcases m with ⟨u,k,n,l,t⟩|⟨i,f⟩
  · rw [page_hit] at t
    obtain ⟨v,rfl,w⟩ := page_only e t
    have b : v.val ∈ printedSet a S :=
      mem_image_of_mem (fun y : Hole g => y.val) (show v ∈ onPage a S from
        mem_filter.mpr ⟨mem_univ _,k⟩)
    exact ⟨v.val,mem_insert_of_mem b,fun q => n (congrArg (page a) (Subtype.ext q)),l,w⟩
  rw [page_hit] at f
  exact (printed_ne _ _ _ f).elim

theorem page_empty (m : S.card < g) (h : crowded S) (a : Option Pin) (r : Hole g) :
    page a r ∉ S := by
  have z : printedSet a S = ∅ := by
    refine wire_boundary (origin g) ((printed_card a S).trans_lt m) ?_
    intro y k
    obtain ⟨v,u,rfl⟩ := mem_image.mp k
    obtain ⟨l,j,d,b,c⟩ := h _ (mem_filter.mp u).2
    exact ⟨l,j,d,printed_shared b,printed_shared c⟩
  intro t
  have b : r.val ∈ printedSet a S := mem_image_of_mem (fun y : Hole g => y.val)
    (show r ∈ onPage a S from mem_filter.mpr ⟨mem_univ _,t⟩)
  rw [z] at b
  exact notMem_empty _ b

end
end EpsNets3D.Transversals.LongGap
