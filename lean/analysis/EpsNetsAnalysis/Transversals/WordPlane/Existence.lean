module

public import EpsNetsAnalysis.Transversals.WordPlane.Cloud
public import EpsNetsAnalysis.Transversals.DHJ.Lines

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


variable [Fintype I] [Fintype A] [Nonempty A] [Nontrivial A] {δ : ℝ}

omit [Fintype I] [Fintype A] [Nonempty A] [Nontrivial A] in
theorem one_axis (x : I → A) (i : I) :
    ∃ l : I → Option A,Active l ∧ fill (x i) l=x := by
  let l (j : I) := if i=j then none else some (x j)
  refine ⟨l,⟨i,by simp [l]⟩,?_⟩
  funext j
  by_cases e : i=j
  · subst j;simp [fill,l]
  simp [fill,l,e]

theorem project (e : δ ≤ 1) (t : ∀ S : Finset (I → A),δ*size (I → A) ≤ S.card →
      ∃ l : I → Option A,Active l ∧ ∀ a,fill a l ∈ S) :
    ∃ X Y : (I → A) → ℝ,Cloud X Y (Fintype.card A) δ := by
  obtain ⟨u,a⟩ := letters A
  obtain ⟨p,b⟩ := horizontal (I:=I) a.inj
  obtain ⟨q,g⟩ := vertical u (image u p)
  have h : Accurate u p q := ⟨a,b,g⟩
  obtain ⟨c,d,v⟩ := exists_pair_ne A
  refine ⟨_,_,b,fun _ _ _ r l => h.size r l,?_,?_⟩
  · intro x
    have y : δ*size (I → A) ≤ (↑(univ : Finset (I → A)).card:ℝ) := by
      rw [card_univ];exact mul_le_of_le_one_left (size_pos _).le e
    obtain ⟨_,⟨i,_⟩,_⟩ := t univ y
    obtain ⟨l,m,r⟩ := one_axis x i
    exact ⟨chain l,in_chain.mpr ⟨_,r⟩,count m,h.line v m⟩
  intro S w
  obtain ⟨l,m,r⟩ := t S w
  exact ⟨chain l,image_subset_iff.mpr (fun i _ => r i),count m,h.line v m⟩

theorem plane {k : ℕ} (d : 2 ≤ k) (p : 0 < δ) (e : δ ≤ 1) :
    ∃ (J : Type) (_ : Fintype J) (_ : Nonempty J) (X Y : J → ℝ),Cloud X Y k δ := by
  let _ : NeZero k := ⟨by omega⟩
  let _ : Nontrivial (Fin k) := ⟨⟨⟨0,by omega⟩,⟨1,by omega⟩,fun h =>
    absurd (congrArg Fin.val h) (by simp)⟩⟩
  obtain ⟨I,i,h⟩ := DHJ.force (Fin k) p
  obtain ⟨X,Y,f⟩ := project e h
  rw [Fintype.card_fin] at f
  exact ⟨I → Fin k,inferInstance,inferInstance,X,Y,f⟩

end
end EpsNets3D.Transversals.WordPlane
