module

public import EpsNetsAnalysis.Transversals.DHJ.Step

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable [Fintype A] [Nonempty A] [Fintype B] [Nonempty B]

theorem den_equiv [Fintype I] (e : A ≃ B) (S : (I → B) → Prop) :
    den (fun x => S (e ∘ x))=den S := by
  let D := Equiv.arrowCongr (Equiv.refl I) e
  rw [den,den,av_eq,av_eq,show size (I → A)=size (I → B) by
    unfold size;rw [Fintype.card_congr D]]
  exact congrArg (fun r : ℝ => r/size (I → B)) (Fintype.sum_equiv D _ _ (fun _ => rfl))

theorem Lines.rename (h : Lines A) (e : A ≃ B) : Lines B := by
  intro δ p
  obtain ⟨I,i,g⟩ := h δ p
  refine ⟨I,i,fun S t f => g (fun x => S (e ∘ x)) (by rwa [den_equiv]) ?_⟩
  intro l a u
  let y := Option.map e ∘ l
  have v : Active y := by
    obtain ⟨j,r⟩ := a
    exact ⟨j,by simp [y,r]⟩
  apply f y v
  intro b
  have m : fill b y=e ∘ fill (e.symm b) l := by
    funext j
    simp only [fill,y,Function.comp_apply]
    cases l j <;> simp
  rw [m]
  exact u _

theorem singleton [Subsingleton A] : Lines A := by
  intro δ p
  refine ⟨Unit,inferInstance,fun S t g => ?_⟩
  let l : Unit → Option A := fun _ => none
  apply g l ⟨(),rfl⟩
  intro a
  by_contra e
  have r : den S ≤ 0 := av_upper (fun y => by rw [no (show ¬S y by
    rwa [Subsingleton.elim y (fill a l)])])
  exact p.not_ge ((t.trans_eq (av_unique _)).trans r)

/-- 密度版 Hales–Jewett 定理。字母和坐标均不要求预先给定编号。 -/
theorem density_hj (A : Type) [Fintype A] [Nonempty A] : Lines A := by
  let F (B : Type) := ∀ [Fintype B] [Nonempty B],Lines B
  suffices t : F A from t
  refine assemble F ?_ ?_ ?_ A
  · intro I J e h _ _
    let _ := Fintype.ofEquiv _ e.symm
    let _ : Nonempty I := Nonempty.map e.symm inferInstance
    exact Lines.rename h e
  · intro _ h
    exact isEmptyElim (Classical.choice h)
  intro I i h _ _
  cases isEmpty_or_nonempty I with
  | inl v =>
    let _ : Subsingleton (Unit ⊕ I) := ⟨by
      rintro (_|a) (_|b) <;> first | rfl | exact isEmptyElim a | exact isEmptyElim b⟩
    exact singleton
  | inr v =>
    let e : Option I ≃ Unit ⊕ I :=
      ⟨fun x => x.elim (.inl ()) Sum.inr,Sum.elim (fun _ => none) some,
        by rintro (_|a) <;> rfl,by rintro (_|a) <;> rfl⟩
    exact Lines.rename (Lines.next h) e

theorem force (A : Type) [Fintype A] [Nonempty A] (p : 0 < δ) :
    ∃ (I : Type) (_ : Fintype I),∀ S : Finset (I → A),
      δ*size (I → A) ≤ S.card →
      ∃ l : I → Option A,Active l ∧ ∀ a,fill a l ∈ S := by
  obtain ⟨I,i,g⟩ := density_hj A δ p
  refine ⟨I,i,fun S h => ?_⟩
  have t : δ ≤ den (fun x => x ∈ S) := by
    rw [den_eq,le_div_iff₀ (size_pos _)]
    simpa using h
  have f := g _ t
  unfold Free at f
  push Not at f
  exact f

end
end EpsNets3D.Transversals.DHJ
