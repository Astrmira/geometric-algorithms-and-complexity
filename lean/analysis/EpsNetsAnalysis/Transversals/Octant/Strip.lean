module

public import EpsNetsAnalysis.Transversals.Octant.Box

@[expose] public section

namespace EpsNets3D.Transversals.Octant
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J α β γ : Type} [DecidableEq I] [LinearOrder α] [LinearOrder β] [LinearOrder γ]
  {n l p : ℕ} {f : I → α} {g : I → β} {h : I → γ} {A B : Finset J} {X S T U : Finset I}
  {F G : J → Finset I}


def Strip (f : I → α) (g : I → β) (h : I → γ) (X S : Finset I) :=
  S ⊆ X ∧ ∀ x ∈ X, (∃ a ∈ S,f x ≤ f a) → (∃ a ∈ S,f a ≤ f x) →
    (∃ b ∈ S,g x ≤ g b) → (∃ c ∈ S,h x ≤ h c) → x ∈ S

omit [DecidableEq I] in
theorem Strip.inside (v : Strip f g h X S) (u : T ⊆ X) (b : S ⊆ T) :
    Strip f g h T S :=
  ⟨b,fun x m => v.2 x (u m)⟩

omit [DecidableEq I] in
theorem Strip.mirror (v : Strip f g h X S) :
    Strip (OrderDual.toDual ∘ f) g h X S :=
  ⟨v.1,fun x m a b => v.2 x m b a⟩

theorem Strip.left (v : Strip f g h X S) (u : T ⊆ X) (c : S ∩ U ≠ ∅)
    (b : ∀ x ∈ T,∀ y ∈ U,f x ≤ f y) :
    Box (OrderDual.toDual ∘ f) g h T (S ∩ T) := by
  obtain ⟨y,r⟩ := nonempty_iff_ne_empty.mpr c
  refine ⟨inter_subset_right,?_⟩
  rintro x m ⟨k,d,a⟩ ⟨i,e,l⟩ ⟨j,z,s⟩
  exact mem_inter.mpr ⟨v.2 x (u m) ⟨y,(mem_inter.mp r).1,b x m y (mem_inter.mp r).2⟩
    ⟨k,(mem_inter.mp d).1,a⟩ ⟨i,(mem_inter.mp e).1,l⟩ ⟨j,(mem_inter.mp z).1,s⟩,m⟩

theorem Strip.right (v : Strip f g h X S) (u : U ⊆ X) (c : S ∩ T ≠ ∅)
    (b : ∀ x ∈ T,∀ y ∈ U,f x ≤ f y) : Box f g h U (S ∩ U) :=
  v.mirror.left u c (fun y r x m => b x m y r)

omit [DecidableEq I] in
theorem Strip.single (v : Strip f g h X S) (c : X.card ≤ 1) : Box f g h X S := by
  refine ⟨v.1,?_⟩
  rintro x m ⟨y,a,_⟩ _ _
  rw [card_le_one.mp c x m y (v.1 a)]
  exact a

end
end EpsNets3D.Transversals.Octant
