module

public import EpsNetsAnalysis.Transversals.Proof17.Heights

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

theorem other_iff (Q T : Finset A) (z : A) :
    (Qᶜ).erase z ⊆ Tᶜ ↔ T ⊆ insert z Q := by
  constructor
  · intro h i m
    by_contra t
    rw [mem_insert,not_or] at t
    exact mem_compl.mp (h (mem_erase.mpr ⟨t.1,mem_compl.mpr t.2⟩)) m
  intro h i m
  obtain ⟨n,l⟩ := mem_erase.mp m
  exact mem_compl.mpr fun w => mem_compl.mp l ((mem_insert.mp (h w)).resolve_left n)

/-- 与点 o 相关的每个基是含 o 的四面体。取其标号补集为块，费用排序给出双向壳分解。 -/
theorem partition (g : General v univ) (p : Apart v o) {d : ℕ}
    (n : Fintype.card A - 4 = d) :
    ∃ G : Gallery A (Bases v o) d, ∀ i, G.tile i = i.valᶜ := by
  obtain ⟨L,r,l,h,w⟩ := levels g o
  have m (i : Bases v o) : (i.valᶜ).card = d := by rw [card_compl,i.property.1,n]
  have next (i : Bases v o) (x) (a : x ∈ i.valᶜ) :
      ∃! j : Bases v o, j ≠ i ∧ (i.valᶜ).erase x ⊆ j.valᶜ := by
    obtain ⟨U,⟨u,e,b⟩,t⟩ := exchange g p i.property (mem_compl.mp a)
    refine ⟨⟨U,u⟩,⟨fun f => e (congrArg Subtype.val f),(other_iff ..).mpr b⟩,?_⟩
    rintro j ⟨n,r⟩
    exact Subtype.ext (t _ ⟨j.property,mt Subtype.ext n,(other_iff ..).mp r⟩)
  exact ⟨⟨fun i => i.valᶜ,L,r,m,l,fun e => h e,fun e => w e,next⟩,fun _ => rfl⟩

theorem face_test (p : Apart v o) {d : ℕ} (G : Gallery A (Bases v o) d)
    (h : ∀ i, G.tile i = i.valᶜ) (D : Finset A) :
    Inside v o Dᶜ ↔ ∃ i, D ⊆ G.tile i := by
  rw [inside_iff p]
  constructor
  · rintro ⟨Q,u,q⟩
    refine ⟨⟨Q,q⟩,?_⟩
    rw [h]
    exact fun _ m => mem_compl.mpr fun w => mem_compl.mp (u w) m
  rintro ⟨i,q⟩
  rw [h] at q
  exact ⟨i.val,fun _ m => mem_compl.mpr fun w => mem_compl.mp (q w) m,i.property⟩

end
end EpsNets3D.Transversals.Records.Gale
