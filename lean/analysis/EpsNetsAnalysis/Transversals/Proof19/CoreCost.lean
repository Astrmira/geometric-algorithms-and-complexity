module

public import EpsNetsAnalysis.Transversals.Proof19.GridReal

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} {R : I → J → Prop} {t : ℕ} {E : Exp I}

def onlySets (A : Finset I) : Finset (Core I J) := A.image Sum.inl

theorem only_sets (A : Finset I) (i : I) :
    (Sum.inl i : Core I J) ∈ onlySets A ↔ i ∈ A := by simp [onlySets]

theorem recover (h : Solvable R) {A : Finset (Core I J)} (v : Cover (scheme R) A) :
    ∃ S, Cover R S ∧ S.card ≤ A.card := by
  choose f y using h
  let p : Core I J → I := Sum.elim id f
  refine ⟨A.image p,?_,card_image_le⟩
  intro j
  obtain ⟨u,b,w⟩ := v (.inr j)
  refine ⟨p u,mem_image_of_mem _ b,?_⟩
  cases u with
  | inl i => exact w
  | inr i =>
    have a : j=i := Sum.inr.inj w
    subst j
    exact y i

theorem only_cover [Nonempty J] {A : Finset I} (v : Cover R A) :
    Cover (scheme R) (onlySets A) := by
  rintro (i|j)
  · obtain ⟨u,h,_⟩ := v (Classical.arbitrary J)
    exact ⟨_,(only_sets _ u).mpr h,trivial⟩
  obtain ⟨u,h,t⟩ := v j
  exact ⟨_,(only_sets _ u).mpr h,t⟩

theorem core_cost [Fintype I] [Fintype J] [Nonempty J] (h : Solvable R) :
    opt (scheme R) = opt R := by
  obtain ⟨A,a,t⟩ := h.attains
  have b := only_cover a
  obtain ⟨U,u,y⟩ := b.solvable.attains
  obtain ⟨S,r,c⟩ := recover h u
  exact le_antisymm (b.opt_le.trans (card_image_le.trans t.le)) (r.opt_le.trans (c.trans y.le))

end
end EpsNets3D.Transversals.Hard.Grid
