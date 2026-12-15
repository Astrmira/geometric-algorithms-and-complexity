module

public import EpsNetsAnalysis.Transversals.Proof17.Injection
public import Mathlib.Algebra.Field.ZMod
public import Mathlib.Algebra.MvPolynomial.PDeriv
public import Mathlib.RingTheory.Localization.Integer
public import Mathlib.LinearAlgebra.Matrix.NonsingularInverse

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MvPolynomial
variable {A I : Type} {d : ℕ}

abbrev Polys (I A : Type) := MvPolynomial (I × Option A) (ZMod 2)
abbrev Frac (I A : Type) := FractionRing (Polys I A)

theorem two_of_map {R S : Type} [CommRing R] [CommRing S] [CharP R 2] (f : R →+* S)
    (h : Function.Injective f) : CharP S 2 where
  cast_eq_zero_iff n := by
    have e := h.eq_iff (a:=(n:R)) (b:=0)
    rw [map_natCast,map_zero] at e
    exact e.trans (CharP.cast_eq_zero_iff R 2 n)

theorem polys_two (I A : Type) : CharP (Polys I A) 2 :=
  two_of_map MvPolynomial.C (C_injective _ _)

theorem frac_two (I A : Type) : CharP (Frac I A) 2 := by
  let _ := polys_two I A
  exact two_of_map _ (IsFractionRing.injective (Polys I A) (Frac I A))

def word (S : Finset I) (f : I → A) : Polys I A :=
  ∏ i ∈ S, X (i,some (f i))

theorem off_deriv (S : Finset I) (f : I → A) (u : Polys I A) (i : I) (j : A) (h : i ∉ S) :
    pderiv (i,some j) (word S f * u^2) = 0 := by
  let D := pderiv (R:=ZMod 2) (i,some j)
  have p : D (word S f) = 0 := by
    induction S using Finset.induction_on with
    | empty => simp [word]
    | @insert k S n ih =>
      rw [mem_insert,not_or] at h
      rw [word,prod_insert n,D.leibniz]
      have a : D (X (k,some (f k))) = 0 := pderiv_X_of_ne
        (fun q => h.1 (congrArg Prod.fst q.symm))
      rw [a,show D (∏ k ∈ S, X (k,some (f k))) = 0 from ih h.2];simp
  let _ := polys_two I A
  have e : D (u^2) = 0 := by rw [sq,D.leibniz,CharTwo.add_self_eq_zero]
  change D _ = 0
  rw [D.leibniz,p,e];simp

theorem peel_row (S : Finset I) (f : I → A) (u : Polys I A) (i : I) (j : A) (h : i ∉ S) :
    pderiv (i,some j) (word (insert i S) f * u^2) =
      if f i = j then word S f * u^2 else 0 := by
  rw [show word (insert i S) f = X (i,some (f i)) * word S f from prod_insert h,mul_assoc,
    Derivation.leibniz,off_deriv S f u i j h]
  by_cases e : f i = j
  · simp [e]
  rw [pderiv_X_of_ne (by simp [e]),ite_eq_right e];simp

end
end EpsNets3D.Transversals.Records.Stair
