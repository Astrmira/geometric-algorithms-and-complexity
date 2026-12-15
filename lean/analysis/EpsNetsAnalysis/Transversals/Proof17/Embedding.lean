module

public import EpsNetsAnalysis.Transversals.Proof17.SidesCount

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}
variable [Fintype A] {v : A → Space 3} {p : A}

def project (D : Finset S) : Finset A := D.image Subtype.val
def restrict (S D : Finset A) := (univ : Finset S).filter (fun i => i.val ∈ D)

omit [Fintype A] in
theorem project_sub (D : Finset S) : project D ⊆ S :=
  image_subset_iff.mpr fun i _ => i.property

omit [Fintype A] in
theorem project_size (D : Finset S) : (project D).card = D.card :=
  card_image_of_injective _ Subtype.val_injective

omit [Fintype A] in
theorem in_project {D : Finset S} {i : S} :
    i.val ∈ project D ↔ i ∈ D := by simp [project]

omit [Fintype A] in
theorem in_restrict {i : S} : i ∈ restrict S D ↔ i.val ∈ D := by simp [restrict]

omit [Fintype A] in
theorem back (l : D ⊆ S) : project (restrict S D) = D := by
  ext x
  exact ⟨fun t => by
    obtain ⟨i,m,rfl⟩ := mem_image.mp t
    exact in_restrict.mp m,
    fun t => mem_image.mpr ⟨⟨x,l t⟩,in_restrict.mpr t,rfl⟩⟩

omit [Fintype A] [DecidableEq A] in
theorem proj_support (S : Finset A) : support (Subtype.val : S → A) = S := by
  ext i
  rw [seen]
  exact ⟨by rintro ⟨a,rfl⟩; exact a.property,fun m => ⟨⟨_,m⟩,rfl⟩⟩

def embed (D : Parts S 3) : Parts A 3 :=
  ⟨project D.val,mem_powersetCard.mpr ⟨subset_univ _,(project_size _).trans (size_part D)⟩⟩

theorem part_surj (T : Parts A 3) (l : T.val ⊆ S) : ∃ D : Parts S 3, embed D = T := by
  have n := (project_size (restrict S T.val)).symm.trans ((congrArg card (back l)).trans (size_part T))
  exact ⟨⟨_,mem_powersetCard.mpr ⟨subset_univ _,n⟩⟩,Subtype.ext (back l)⟩

omit [Fintype A] [DecidableEq A] in
theorem triple_unique {D E : Parts S 3} (h : triple D = triple E) : D = E :=
  Subtype.ext ((triple_set D).symm.trans ((congrArg support h).trans (triple_set E)))

def align (b : Selector v) (S : Finset A) : Selector (v ∘ (Subtype.val : S → A)) := by
  let f (x : Fin 3 → S) : Fin 3 → A :=
    if t : ∃ D : Parts S 3, x = triple D then triple (embed t.choose) else Subtype.val ∘ x
  refine ⟨fun x => b.normal (f x),fun x => b.offset (f x),fun _ => b.proper _,fun x i => ?_⟩
  unfold f
  split
  next h =>
    have r : (x i).val ∈ (embed h.choose).val := by
      rw [congrFun h.choose_spec i];exact in_project.mpr (show triple h.choose i ∈ h.choose.val from (listing h.choose i).property)
    exact on_base b r
  exact b.through _ i

end
end EpsNets3D.Transversals.Records.Prefix
