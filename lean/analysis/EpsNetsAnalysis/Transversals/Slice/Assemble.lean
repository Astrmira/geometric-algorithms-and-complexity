module

public import EpsNetsAnalysis.Transversals.Slice.Choices
public import EpsNetsAnalysis.Transversals.Slice.Cut

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {f g : I → ℝ} {S : Finset I}

omit [DecidableEq I] in
theorem one_piece (h : 1 ≤ b) (p : Regular b A f g) (m : S.Nonempty)
    (w : ∀ i,i ∈ S ↔ A.hit (f i) (g i)) :
    ∃ (F : Finset I) (z : Bool × Kind),F ⊆ S ∧ S.card ≤ 1806*F.card ∧
      Good b f (flip z.1 ∘ g) F z.2 := by
  obtain ⟨e,l,u,Y,a,y,c⟩ := segment m w
  have v := p.reflect e
  have t : Piece b f (flip e ∘ g) Y 258 := by
    rcases lt_or_ge (√((A.swapY e).rad u)) (thin b) with r|r
    · exact a.tiny h r v.tag
    exact a.cut h v r
  obtain ⟨F,j,s,z,b⟩ := t
  exact ⟨F,(e,j),s.trans y,by omega,b⟩

omit [DecidableEq I] [Fintype J] [DecidableEq J] in
theorem assemble (h : 1 ≤ b) (f g : I → ℝ) {G : J → Finset I}
    (p : ∀ j,∃ A,Regular b A f g ∧ ∀ i,i ∈ G j ↔ A.hit (f i) (g i))
    (m : ∀ j,(G j).Nonempty) :
    ∃ (F : J → Finset I) (t : J → Bool × Kind),
      (∀ j,F j ⊆ G j) ∧ (∀ j,(G j).card ≤ 1806*(F j).card) ∧
      Ordered.Pieces F t (fun z => z.2.key f (flip z.1 ∘ g))
        (fun z => z.2.zone b f (flip z.1 ∘ g)) 32 (1442*b) := by
  choose A a y using p
  choose F t s n v using fun j => one_piece h (a j) (m j) (y j)
  refine ⟨F,t,s,n,⟨fun j => (v j).sub,?_,?_⟩⟩
  · intro i j e
    have q := v j
    rw [←e] at q
    exact (v i).block q
  intro i
  obtain ⟨W,c,u⟩ := both_choices h f g i
  exact ⟨W,c,fun j => u _ _ (v j).valid⟩


end
end EpsNets3D.Transversals.Slice
