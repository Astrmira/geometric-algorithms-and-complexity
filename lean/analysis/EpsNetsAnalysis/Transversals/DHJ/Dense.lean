module

public import EpsNetsAnalysis.Transversals.DHJ.Common

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable [Fintype A] [Nonempty A]

theorem Dense.product [Fintype I] (h : Dense A I) (q : Dense A J) : Dense A (I ⊕ J) := by
  intro δ d
  obtain ⟨X,_,θ,u,r⟩ := h.common d
  obtain ⟨Y,_,l⟩ := q θ u
  refine ⟨X ⊕ Y,inferInstance,fun S a => ?_⟩
  have g : δ ≤ av (fun y : Y → A => den (fun x : X → A => S (join x y))) := by
    have a' : δ ≤ av (fun x => flag (S x)) := by convert! a using 1;congr 1;exact Subsingleton.elim ..
    rw [split_av,swap] at a'
    exact a'
  obtain ⟨E,c⟩ := r (fun x y => S (join x y)) g
  obtain ⟨D,v⟩ := l _ c
  refine ⟨E.pair D,fun x => ?_⟩
  change S ((E.pair D).run id x)
  rw [←decompose x,Chart.pair_run]
  exact v _ _

theorem Lines.dense (h : Lines A) (I : Type) [Fintype I] : Dense A I := by
  refine assemble (Dense A) (fun _ _ => Dense.same) ?_ (fun _ _ => h.single.product) I
  intro δ d
  refine ⟨Empty,inferInstance,fun S p => ⟨Chart.refl ..,?_⟩⟩
  intro x
  by_contra e
  have v : ∀ y,flag (S y) ≤ 0 := by
    intro y
    rw [no (show ¬S y by rwa [Subsingleton.elim y ((Chart.refl _ _).read x)])]
  exact (not_lt.mpr (av_upper v)) (lt_of_lt_of_le d p)

omit [Fintype A] [Nonempty A] in
theorem fill_every (a : A) (x : I → A) : fill a (some ∘ x) = x := rfl

omit [Fintype A] [Nonempty A] in
theorem exists_active {S : (I → A) → Prop} (E : Chart A Unit I) (v : ∀ x,S (E.read x)) :
    ¬Free S := by
  let l : Unit → Option A := fun _ => none
  intro h
  apply h _ (E.active (show Active l from ⟨(),rfl⟩))
  intro a
  rw [Chart.fill_lift]
  exact v _

theorem Dense.lines (h : Dense A Unit) : Lines A := by
  intro δ d
  obtain ⟨I,k,u⟩ := h δ d
  refine ⟨I,k,fun S t => ?_⟩
  obtain ⟨E,f⟩ := u S t
  exact exists_active E f

end
end EpsNets3D.Transversals.DHJ
