module

public import EpsNetsAnalysis.Transversals.Proof17.BaseLayer

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}
variable [Fintype A] {v : A → Space 3} {p : A}

theorem removed_general (g : General v univ) (h : p ∉ T) :
    Apart (v ∘ (Subtype.val : T → A)) (v p) := by
  intro Q e
  have n : (insert p (project Q)).card ≤ 4 := by
    have t := card_insert_le p (project Q)
    rw [project_size] at t;omega
  obtain ⟨a,m⟩ := g _ (subset_univ _) n (fun i => if i=p then 1 else 0)
  refine ⟨a,(m p (mem_insert_self ..)).trans (ite_eq_left rfl),fun i y => ?_⟩
  exact (m i.val (mem_insert_of_mem (in_project.mpr y))).trans
    (ite_eq_right fun t : i.val = p => h (t ▸ i.property))

omit [Fintype A] in
theorem removed_inside (v : A → Space 3) (m : p ∈ S) (d : D ⊆ S) :
    (p ∈ S \ D ∧ p ∉ points v (S \ D)) ↔
    D ⊆ S.erase p ∧ Inside (v ∘ (Subtype.val : S.erase p → A)) (v p)
      (restrict (S.erase p) D)ᶜ := by
  constructor
  · rintro ⟨l,n⟩
    have u := (Finset.mem_sdiff.mp l).2
    refine ⟨fun i h => mem_erase.mpr ⟨fun e => u (e ▸ h),d h⟩,?_⟩
    rintro ⟨a,h⟩
    refine n (mem_filter.mpr ⟨l,a,fun i s ne => ?_⟩)
    obtain ⟨y,z⟩ := Finset.mem_sdiff.mp s
    exact h ⟨i,mem_erase.mpr ⟨ne,y⟩⟩ (mem_compl.mpr (mt in_restrict.mp z))
  rintro ⟨b,n⟩
  refine ⟨Finset.mem_sdiff.mpr ⟨m,fun z => notMem_erase _ _ (b z)⟩,fun l => ?_⟩
  obtain ⟨a,u⟩ := (mem_filter.mp l).2
  refine n ⟨a,fun i s => ?_⟩
  obtain ⟨e,t⟩ := mem_erase.mp i.property
  exact u i.val (Finset.mem_sdiff.mpr ⟨t,mt in_restrict.mpr (mem_compl.mp s)⟩) e

omit [Fintype A] in
theorem project_iff (U : Finset T) (D : Finset A) :
    D ⊆ project U ↔ D ⊆ T ∧ restrict T D ⊆ U := by
  constructor
  · intro h
    exact ⟨h.trans (project_sub _),fun _ l => in_project.mp (h (in_restrict.mp l))⟩
  rintro ⟨t,l⟩
  exact (back t).ge.trans ((image_subset_image_iff Subtype.val_injective).mpr l)

abbrev Fiber (v : A → Space 3) (S : Finset A) (p : A) :=
  Bases (v ∘ (Subtype.val : S.erase p → A)) (v p)

theorem covered {d} (g : General v univ) (m : p ∈ S)
    (G : Gallery (S.erase p) (Fiber v S p) d) (b : ∀ i, G.tile i = i.valᶜ) (l : D ⊆ S) :
    p ∈ S \ D ∧ p ∉ points v (S \ D) ↔ ∃ i, D ⊆ project (G.tile i) := by
  have t := removed_general (p:=p) g (notMem_erase p S)
  rw [removed_inside v m l,face_test t G b]
  simp_rw [project_iff]
  exact exists_and_left.symm

end
end EpsNets3D.Transversals.Records.Prefix
