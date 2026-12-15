module

public import EpsNetsAnalysis.Transversals.Proof19.GuardImage

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Guard
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Hyp
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {d t : ℕ}
  {U : I → Space (d+1)} {p : J → Space (d+1)}
  {f : Sites I J → ℝ × Space d} {E : Exp I}

theorem exact_cost [Nonempty I] (b : Solvable R) (h : Image R f) : opt (tests f) = opt R + 1 := by
  refine le_antisymm (guard_cost b h.toInduced).2.1 ?_
  have a : Solvable (tests f) := fun i => ⟨i,h.toConfiguration.self i⟩
  obtain ⟨S,t,q⟩ := a.attains
  obtain ⟨v,r,m⟩ := t center
  have c : center ∈ S := h.necessary v m ▸ r
  choose y g using b
  let φ : Sites I J → I := Sum.elim (Sum.elim id (fun _ => Classical.arbitrary I)) y
  have u : Cover R ((S.erase center).image φ) := by
    intro j
    obtain ⟨x,k,p⟩ := t (.inr j)
    have e : x ≠ center := by
      rintro rfl
      exact (h.target _ _).mp p
    refine ⟨_,mem_image_of_mem _ (mem_erase.mpr ⟨e,k⟩),?_⟩
    rcases x with (i|i)|i
    · exact (h.target _ _).mp p
    · exact (e rfl).elim
    have l : Sum.inr i = (Sum.inr j : Sites I J) := (h.isolated _ _).mp p
    exact Sum.inr.inj l ▸ g i
  have z := u.opt_le.trans card_image_le
  rw [card_erase_of_mem c] at z
  have := card_pos.mpr (show S.Nonempty from ⟨_,c⟩)
  omega

def selection (A : Finset I) : Finset (Sites I J) := insert center (A.image orig)

omit [Fintype I] [Fintype J] in
theorem selected_bit (i : I) :
    Send.pull (selection (J:=J)) (bit (orig i)) = bit i := by
  ext S;simp [Send.pull_bit,selection,orig,center]

omit [Fintype I] [Fintype J] in
theorem fixed_bit : Send.pull (selection (I:=I) (J:=J)) (bit center) = 1 := by
  ext S;simp [Send.pull_bit,selection]

omit [Fintype I] [Fintype J] in
theorem absent_bit (j : J) :
    Send.pull (selection (I:=I)) (bit (.inr j)) = 0 := by
  ext S;simp [Send.pull_bit,selection,center,orig]

end
end EpsNets3D.Transversals.Hard.Guard
