module

public import EpsNetsAnalysis.Transversals.Proof19.Gabriel
public import EpsNetsAnalysis.Transversals.Remaining.Conditions

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
abbrev Perm (I : Type) := Equiv.Perm I
variable {I : Type} [Fintype I] {q n a : ℕ} {U V W D : Finset I}

theorem move (h : V.card = W.card) : ∃ f : Perm I, V.image f = W := by
  let e : V ≃ W := Fintype.equivOfCardEq (by simpa)
  let c : {x // x ∉ V} ≃ {x // x ∉ W} := Fintype.equivOfCardEq (by
    rw [Fintype.card_subtype_compl,Fintype.card_subtype_compl]
    simp [h])
  let f := (Equiv.sumCompl (· ∈ V)).symm.trans
    ((Equiv.sumCongr e c).trans (Equiv.sumCompl (· ∈ W)))
  refine ⟨f,eq_of_subset_of_card_le ?_ ?_⟩
  · intro i m
    obtain ⟨j,b,rfl⟩ := mem_image.mp m
    simp [f,Equiv.sumCompl_symm_apply_of_pos b]
  rw [card_image_of_injective _ f.injective,h]

def fiber (U V : Finset I) := univ.filter fun f : Perm I => U.image f = V

theorem transitive (U : Finset I) (h : V.card = W.card) :
    (fiber U V).card ≤ (fiber U W).card := by
  obtain ⟨f,y⟩ := move h
  apply card_le_card_of_injOn (fun g => f*g)
  · intro g a
    have e := (mem_filter.mp a).2
    exact mem_filter.mpr ⟨mem_univ _,by rw [Equiv.Perm.coe_mul,←image_image,e,y]⟩
  intro x _ y _ p
  exact mul_left_cancel p

theorem uniform (U : Finset I) (h : V.card = W.card) :
    (fiber U V).card = (fiber U W).card :=
  le_antisymm (transitive U h) (transitive U h.symm)

end
end EpsNets3D.Transversals.Hard.Limited
