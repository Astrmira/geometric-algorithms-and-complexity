module

public import EpsNetsAnalysis.Transversals.Turns.Cells
public import EpsNetsAnalysis.Transversals.Turns.Flat

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


open Service
variable {p q : I}

def family (U : Finset I) (V Y : I → ℝ) (b : ℕ) : Class I :=
  fun S A => A ⊆ U ∧ A ⊆ S ∧ ∃ P Q : ℝ[X],
    P.natDegree ≤ b ∧ Q.natDegree ≤ b ∧ Exact U S V Y P Q

def orientations (U : Finset I) (V Y : I → ℝ) (b : ℕ) :=
  either (either (TypeOf U V Y b) (TypeOf U V (fun p => -Y p) b))
    (either (TypeOf U (fun p => -V p) Y b) (TypeOf U (fun p => -V p) (fun p => -Y p) b))

theorem classify (t : 0 < x) (h : Good (family U V Y b) S x) :
    Good (orientations U V Y b) S (x/tiles b) := by
  obtain ⟨A,m,l,r,P,Q,p,q,h⟩ := h
  obtain ⟨Z,z,u,v,f,g⟩ := select p q V Y t m
  have a := z.trans l
  have d := z.trans r
  have c : (reflect P).natDegree ≤ b := (deg P).trans_le p
  have e : (reflect Q).natDegree ≤ b := (deg Q).trans_le q
  refine ⟨Z,u,?_⟩
  rcases choose v f with y|y <;> rcases choose v g with w|w
  · exact .inl (.inl (one h a d p q y w))
  · exact .inl (.inr (one h.vertical a d p e y w))
  · exact .inr (.inl (one h.horizontal a d c q y w))
  exact .inr (.inr (one h.horizontal.vertical a d c e y w))

end
end EpsNets3D.Transversals.Turns
