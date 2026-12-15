module

public import EpsNetsAnalysis.Transversals.Proof19.ThreeMaps
public import EpsNetsAnalysis.Transversals.Remaining.UnboundedRows

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open CheckRows
variable {I : Type} [Fintype I] {F : Maps I 3} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I 3))} {X Y : Finset I} {q : ℕ}

omit [Fintype I] in
theorem slots_exact (P : Finset (Edge I 3)) (j) : (slots P j).card = P.card * 4 := by
  unfold slots
  rw [card_image_of_injective _ (fun a b h => congrArg Prod.fst h)]
  simp [Pattern]

omit [Fintype I] in
theorem right_exact (F : Maps I 3) (Y : Finset I) : (planeR F Y).card = 3*Y.card := by
  have inj : Function.Injective (back F) := by
    rintro ⟨j,x⟩ ⟨k,y⟩ h
    simp only [back,Prod.mk.injEq] at h
    obtain ⟨rfl,h⟩ := h
    rw [(F j).symm.injective h]
  rw [planeR,card_image_of_injective _ inj,left_card]

def occurrences (F : Maps I 3) (v : Label I 3) :=
  univ.filter fun o => tag F o = v

theorem count_occurrences (F : Maps I 3) (v : Label I 3) :
    (occurrences F v).card = Sum.elim (fun _ => 12) (fun _ => 4) v := by
  rcases v with ⟨(_|_),x⟩|e
  · have eq : occurrences F (.inl (false,x)) = slots (planeL {x}) 0 := by
      ext ⟨⟨a,b⟩,j⟩
      rw [occurrences,Finset.mem_filter]
      fin_cases j <;> simp [slots,tag,inputs,left,right,left_iff]
    rw [eq,slots_exact,left_card,card_singleton]
    rfl
  · have eq : occurrences F (.inl (true,x)) = slots (planeR F {x}) 1 := by
      ext ⟨⟨a,b⟩,j⟩
      rw [occurrences,Finset.mem_filter]
      fin_cases j <;> simp [slots,tag,inputs,left,right,right_iff]
    rw [eq,slots_exact,right_exact,card_singleton]
    rfl
  · have eq : occurrences F (.inr e) = slots {e} 2 := by
      ext ⟨⟨a,b⟩,j⟩
      rw [occurrences,Finset.mem_filter]
      rw [slots,mem_image]
      fin_cases j <;> simp only [Prod.mk.injEq,mem_product,mem_univ,mem_singleton] <;>
        simp [tag,inputs,left,right]
    rw [eq,slots_exact,card_singleton]
    rfl

end
end EpsNets3D.Transversals.Hard.Limited
