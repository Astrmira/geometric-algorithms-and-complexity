module

public import EpsNetsAnalysis.Transversals.Proof19.DualDistance

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

omit [Fintype F] in
theorem cancellation (p : InBox S a) (q : InBox T b) :
    2*(S∪T).card + wt a + wt b ≤ wt (a+b) + 2*S.card + 2*T.card := by
  have u : nz a ∪ nz b ⊆ nz (a+b) ∪ (S∩T) := by
    intro i h
    simp only [mem_union,mem_nz,Pi.add_apply,mem_inter] at h ⊢
    by_cases k : i ∈ S
    · by_cases t : i ∈ T
      · exact .inr ⟨k,t⟩
      rw [q i t,add_zero];exact .inl (h.resolve_right (not_not.mpr (q i t)))
    rw [p i k,zero_add];exact .inl (h.resolve_left (not_not.mpr (p i k)))
  have g := (card_le_card u).trans (card_union_le ..)
  have v := card_le_card (inter_subset_inter (box_le p) (box_le q))
  have := card_union_add_card_inter S T
  have := card_union_add_card_inter (nz a) (nz b)
  unfold wt;omega

def scope (H : J → Option F ↪ I) (A : Finset J) := A.biUnion fun e => row (H e)

omit [Fintype I] in
theorem scope_box {x : J → I → F} (p : ∀ e ∈ A, Dual (H e) (x e)) :
    InBox (scope H A) (∑ e ∈ A, x e) := by
  intro i h
  rw [Finset.sum_apply]
  exact sum_eq_zero fun e b => (p e b).1 i fun t => h (mem_biUnion.mpr ⟨e,b,t⟩)

theorem total_loss {x : J → I → F} (p : ∀ e ∈ A, Dual (H e) (x e)) (v : ∀ e ∈ A, x e ≠ 0) :
    2*(scope H A).card + 3*A.card ≤
      wt (∑ e ∈ A,x e) + 2*(Fintype.card F+1)*A.card := by
  induction A using Finset.induction_on with
  | empty => simp [scope]
  | @insert e A h ih =>
    have r := p e (mem_insert_self ..)
    have t : ∀ j ∈ A, Dual (H j) (x j) := fun j l => p j (mem_insert_of_mem l)
    have w := cancellation r.1 (scope_box t)
    rw [arity] at w
    have d := dual_distance r (v e (mem_insert_self ..))
    have g := ih t fun j l => v j (mem_insert_of_mem l)
    rw [card_insert_of_notMem h,sum_insert h,mul_add (2*_),mul_one,scope,biUnion_insert]
    unfold scope at w g
    omega

end
end EpsNets3D.Transversals.Hard.Code
