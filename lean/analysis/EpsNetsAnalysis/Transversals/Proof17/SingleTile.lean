module

public import EpsNetsAnalysis.Transversals.Proof17.Deletion

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}
variable [Fintype A] {v : A → Space 3} {p : A}

variable {B : Type} [Fintype B] {d : ℕ}

omit [Fintype A] in
theorem image_le (U : Finset S) (D : Finset A) :
    project U ⊆ D ↔ U ⊆ restrict S D := by
  rw [project,image_subset_iff]
  exact ⟨fun f _ m => in_restrict.mpr (f _ m),fun f _ m => in_restrict.mp (f m)⟩

omit [Fintype A] in
theorem one_tile (G : Gallery T B d) (D : Finset A) :
    flag (∃ i, D ⊆ project (G.tile i)) =
    ∑ i, flag (project (G.lower i) ⊆ D ∧ D ⊆ project (G.tile i)) := by
  by_cases h : ∃ i, D ⊆ project (G.tile i)
  · rw [show flag (∃ i, D ⊆ project (G.tile i)) = 1 from ite_eq_left h]
    obtain ⟨j,l⟩ := h
    obtain ⟨t,y⟩ := (project_iff ..).mp l
    obtain ⟨i,f,q⟩ := G.first (S:=restrict T D) ⟨j,y⟩
    rw [sum_eq_single_of_mem i (mem_univ _) (fun k _ n => ?_)]
    · exact (ite_eq_left ⟨(image_le ..).mpr f,(project_iff ..).mpr ⟨t,q⟩⟩).symm
    apply ite_eq_right
    rintro ⟨a,b⟩
    have p := G.up (f.trans ((project_iff ..).mp b).2)
    have w := G.up (((image_le ..).mp a).trans q)
    exact (p.resolve_left n.symm).not_ge (w.resolve_left n).le
  rw [show flag (∃ i, D ⊆ project (G.tile i)) = 0 from ite_eq_right h]
  exact (sum_eq_zero fun i _ => ite_eq_right (fun l => h ⟨i,l.2⟩)).symm

theorem invisible_one (g : General v univ) (m : p ∈ S)
    (G : Gallery (S.erase p) (Fiber v S p) d) (b : ∀ i, G.tile i = i.valᶜ) (r : ℕ) :
    (∑ D ∈ S.powerset, pay S r D * flag (p ∈ S \ D ∧ p ∉ points v (S \ D))) =
      ∑ i, acc 4 r (X^(G.lower i).card * Y^5) := by
  have a (D) (l : D ∈ S.powerset) :
      pay S r D * flag (p ∈ S \ D ∧ p ∉ points v (S \ D)) =
      ∑ i, pay S r D * flag (project (G.lower i) ⊆ D ∧ D ⊆ project (G.tile i)) := by
    rw [covered g m G b (mem_powerset.mp l),one_tile, mul_sum]
  rw [sum_congr rfl a,sum_comm]
  refine sum_congr rfl fun i _ => ?_
  have q := (image_subset_image_iff Subtype.val_injective).mpr (G.sub i)
  rw [interval_sum r (show project _ ⊆ project _ from q) ((project_sub _).trans (erase_subset p S)),
    project_size,project_size,b,card_compl,Fintype.card_coe,i.property.1]
  have := card_erase_add_one m
  have h := card_le_univ i.val
  rw [i.property.1,Fintype.card_coe] at h
  rw [show S.card - ((S.erase p).card - 4) = 5 by omega]

end
end EpsNets3D.Transversals.Records.Prefix
