module

public import EpsNetsAnalysis.Transversals.Proof19.PermFiber

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I : Type} [Fintype I] {q n a : ℕ} {U V W D : Finset I}

def stays (U W : Finset I) := univ.filter fun f : Perm I => U.image f ⊆ W

theorem count (U W : Finset I) :
    (stays U W).card = W.card.choose U.card * (fiber U U).card := by
  have a : (stays U W).card =
      ∑ V ∈ powersetCard U.card W, (fiber U V).card := by
    simp only [stays,fiber,card_filter]
    rw [sum_comm (s:=powersetCard U.card W)]
    apply sum_congr rfl
    intro f _
    simp [mem_powersetCard,card_image_of_injective _ f.injective]
  rw [a,←card_powersetCard,←smul_eq_mul,←sum_const]
  exact sum_congr rfl fun V t => uniform _ (mem_powersetCard.mp t).2

theorem all (U : Finset I) :
    Fintype.card (Perm I) = (Fintype.card I).choose U.card * (fiber U U).card := by
  have a := count U univ
  simpa [stays] using a

theorem event {D : Type} [Fintype D] (p : D → Prop) [DecidablePred p] :
    Sample.chance p = ((univ.filter p).card:ℝ)/Fintype.card D := by
  unfold Sample.chance Code.avg
  rw [←sum_boole]
  congr 1
  apply sum_congr rfl
  intro i _
  by_cases h : p i <;> simp [h]

theorem probability (U W : Finset I) :
    Sample.chance (fun f : Perm I => U.image f ⊆ W) =
    (W.card.choose U.card:ℝ) / (Fintype.card I).choose U.card := by
  have p : 0 < (fiber U U).card := card_pos.mpr ⟨1,by simp [fiber]⟩
  rw [event]
  change ((stays U W).card:ℝ) / _ = _
  rw [all U,count U W,Nat.cast_mul,Nat.cast_mul]
  exact mul_div_mul_right _ _ (by positivity)

end
end EpsNets3D.Transversals.Hard.Limited
