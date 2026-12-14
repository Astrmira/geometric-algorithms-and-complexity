module

public import EpsNetsAnalysis.Transversals.Fusion16.Global

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}


abbrev Join (X U V : Type) := X ⊕ U ≃ V

def old (E : Join X U V) (x : X) := E (.inl x)
def fresh (E : Join X U V) (u : U) := E (.inr u)

variable (E : Join X U V)

theorem excl (u : U) (x : X) : fresh E u ≠ old E x := E.injective.ne (by simp)

theorem fresh_inj : Function.Injective (fresh E) := E.injective.comp Sum.inr_injective
theorem old_inj : Function.Injective (old E) := E.injective.comp Sum.inl_injective

def coreTarget (u : U) (x : X) : Dest (fresh E u) := ⟨old E x,excl E u x⟩

def newTarget (u : U) (v : Dest u) : Dest (fresh E u) :=
  ⟨fresh E v.val,(fresh_inj E).ne v.property⟩

theorem cases_target (u : U) (j : Dest (fresh E u)) :
    (∃ i, j=coreTarget E u i) ∨ (∃ v,j=newTarget E u v) := by
  obtain ⟨x,e⟩ := E.surjective j.val
  rcases x with i|v
  · exact Or.inl ⟨i,Subtype.ext e.symm⟩
  have h : u ≠ v := by
    rintro rfl
    exact j.property e
  exact Or.inr ⟨⟨v,h⟩,Subtype.ext e.symm⟩

def closer (P : V → Space d) (v i j : V) :=
  dist (P i) (P j) < dist (P v) (P j)

structure Copy (P : V → Space d) (R S : X → X → Prop) : Prop where
  positive : ∀ u i j,R i j → closer P (fresh E u) (old E i) (old E j)
  forced : ∀ u v j,closer P (fresh E u) v (old E j) → ∃ i,v=old E i ∧ S i j

variable {E} {P : V → Space d} {R S : X → X → Prop} [Fintype X]

theorem Copy.single_lower (h : Copy E P R S) (p : Function.Injective P)
    (b : ∀ A,Cover S A → Z ≤ (A.card:ℝ)) (u : U) [Fintype V] [DecidableEq V] :
    Z ≤ opt (fromSite P (fresh E u)) := by
  obtain ⟨A,g,e⟩ := (shifted p (fresh E u)).solvable.attains
  let T := univ.filter (fun x => coreTarget E u x ∈ A)
  have c : Cover S T := by
    intro j
    obtain ⟨i,m,v⟩ := g (coreTarget E u j)
    obtain ⟨x,r,l⟩ := h.forced u i.val j ((progresses (P:=P) (v:=fresh E u) (x:=i) (y:=coreTarget E u j)).mp v)
    have t : i=coreTarget E u x := Subtype.ext r
    exact ⟨x,mem_filter.mpr ⟨mem_univ _,t ▸ m⟩,l⟩
  have f : Function.Injective (coreTarget E u) :=
    fun _ _ e => old_inj E (congrArg Subtype.val e)
  have a : T.card ≤ A.card := card_le_card_of_injOn _ (fun _ m => (mem_filter.mp m).2) f.injOn
  exact (b T c).trans (Nat.cast_le.mpr (a.trans_eq e))

end
end EpsNets3D.Transversals.Fusion16
