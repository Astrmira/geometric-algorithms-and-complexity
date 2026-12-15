module

public import EpsNetsAnalysis.Transversals.Proof19.TowerRule

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : Node I J K → Space d} {s : V}

theorem Rule.serve [Nonempty J] (b : Rule R x) (r : K) {A : Finset I} (a : Cover R A) :
    Cover (outgoing x (sol r)) (chosen A) := by
  rintro ⟨(i|⟨⟩)|u,h⟩
  · obtain ⟨y,t,c⟩ := only_cover a i
    exact ⟨base y,mem_insert_of_mem (mem_image_of_mem _ t),
      (b.core _ _ _).mpr ⟨y,rfl,c⟩⟩
  · exact ⟨hub,mem_insert_self _ _,(b.forced _ _).mpr rfl⟩
  exact ⟨hub,mem_insert_self _ _,b.external r u (by rintro rfl;exact h rfl)⟩

theorem in_trim {A B : Type} [Fintype A] {p : A → B} {U : Finset B} {i : A} :
    i ∈ trim p U ↔ p i ∈ U := by simp [trim]

theorem Rule.extract [Fintype I] [Fintype J] (b : Rule R x) (r : K)
    {A : Finset (Node I J K)} (a : Cover (outgoing x (sol r)) A) (v : Solvable R) :
    ∃ S, Cover R S ∧ S.card + 1 ≤ A.card := by
  obtain ⟨y,t,c⟩ := a ⟨hub,sol_hub _⟩
  have e : y = hub := (b.forced r y).mp c
  subst y
  let U := (A.erase hub)
  have q : Cover (scheme R) (trim base U) := by
    intro i
    obtain ⟨y,f,l⟩ := a ⟨base i,sol_base _ _⟩
    obtain ⟨j,rfl,p⟩ := (b.core _ _ _).mp l
    exact ⟨j,in_trim.mpr (mem_erase.mpr ⟨(hub_base _).symm,f⟩),p⟩
  obtain ⟨S,s,w⟩ := recover v q
  have k : (trim base U).card ≤ U.card := by
    rw [←card_image_of_injective _ (base_inj (K:=K))]
    apply card_le_card
    intro i z
    obtain ⟨u,b,rfl⟩ := mem_image.mp z
    exact in_trim.mp b
  refine ⟨S,s,?_⟩
  have k := w.trans k
  rw [show U = A.erase hub from rfl,card_erase_of_mem t] at k
  have u := card_pos.mpr (show A.Nonempty from ⟨_,t⟩)
  omega

theorem Rule.exact [Fintype I] [Fintype J] [Fintype K] [Nonempty J]
    (b : Rule R x) (v : Solvable R) (r : K) :
    opt (outgoing x (sol r)) = opt R + 1 := by
  obtain ⟨A,a,y⟩ := v.attains
  have g := b.serve r a
  apply le_antisymm
  · refine g.opt_le.trans (le_trans (card_insert_le ..) ?_)
    exact Nat.add_le_add_right (card_image_le.trans (card_image_le.trans y.le)) _
  obtain ⟨U,t,p⟩ := g.solvable.attains
  obtain ⟨S,c,f⟩ := b.extract r t v
  exact (Nat.add_le_add_right c.opt_le _).trans (f.trans p.le)

end
end EpsNets3D.Transversals.Hard.Tower
