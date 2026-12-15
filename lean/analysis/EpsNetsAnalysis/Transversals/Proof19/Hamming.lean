module

public import EpsNetsAnalysis.Transversals.Proof19.Projection

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}

def nz (a : I → F) := univ.filter fun i => a i ≠ 0
def wt (a : I → F) := (nz a).card

omit [Fintype F] in
@[simp] theorem mem_nz : i ∈ nz a ↔ a i ≠ 0 := by simp [nz]

omit [Fintype F] in
theorem box_le (p : InBox S a) : nz a ⊆ S := by
  intro i h;exact of_not_not fun t => mem_nz.mp h (p i t)

omit [Fintype F] in
theorem add_le (a b : I → F) : wt (a+b) ≤ wt a + wt b := by
  refine (card_le_card (show nz (a+b) ⊆ nz a ∪ nz b from ?_)).trans (card_union_le ..)
  intro i
  simp only [mem_nz,mem_union,Pi.add_apply]
  contrapose!;rintro ⟨h,k⟩;rw [h,k,add_zero]

omit [Fintype F] in
@[simp] theorem neg_weight (a : I → F) : wt (-a) = wt a := by
  simp [wt,nz]

omit [Fintype F] in
theorem sub_le (a b : I → F) : wt (a-b) ≤ wt a + wt b := by
  simpa [sub_eq_add_neg] using add_le a (-b)

theorem heavy (h : Low d f) (p : d < wt a) : coeff f a = 0 := by
  induction h with
  | monoX S t =>
    rw [coeff,eval_X]
    have g (x : I → F) : a ≠ mask S x := by
      intro k
      exact (not_le_of_gt p) (k ▸ (card_le_card (box_le (in_mask S x))).trans t)
    simp [block,impulse,g]
  | add _ _ u v => rw [coeff,map_add,←coeff,←coeff,u,v,zero_add]
  | smul r _ u => rw [coeff,map_smul,←coeff,u,smul_zero]

end
end EpsNets3D.Transversals.Hard.Code
