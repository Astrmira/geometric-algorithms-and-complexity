module

public import EpsNetsAnalysis.Transversals.Service.Marks

@[expose] public section

namespace EpsNets3D.Transversals.Service
noncomputable section
open scoped Classical
open Finset

open Real TimeGrid Shallow
variable {I J : Type} {S A X : Finset I} {d L : ℕ} {M w h t C E : ℝ}
  {P : I → Test d} {R T V : Finset I → Finset I → Prop}

variable {G Z : J → Finset I} {Y : ℕ → Finset J}


theorem mass2 [DecidableEq I] {U W : Finset I} (e : A ⊆ U ∪ W) :
    (A.card:ℝ) ≤ U.card+(W.card:ℝ) := by
  exact_mod_cast (card_le_card e).trans (card_union_le ..)

theorem small (u : 0 < t) (h : ¬Good R S t) (g : A.Nonempty → R S A) :
    (A.card:ℝ) < t := by
  by_contra! l
  exact h ⟨A,l,g (card_pos.mp (Nat.cast_pos.mp (u.trans_le l)))⟩

theorem three [DecidableEq I] {U W B : Finset I} (u : 0 < t) (h : t ≤ A.card)
    (e : ∀ x ∈ A,x ∈ U ∨ x ∈ W ∨ x ∈ B)
    (r : U.Nonempty → R S U) (s : W.Nonempty → R S W) (v : B.Nonempty → R S B) :
    Good R S (t/3) := by
  have k := mass2 (U:=U) (W:=W ∪ B) (A:=A)
    (fun x a => mem_union.mpr ((e x a).imp_right mem_union.mpr))
  by_contra d
  have p := small (by positivity) d r
  have q := small (by positivity) d s
  have y := small (by positivity) d v
  linarith only [p,q,y,k,h,mass2 (U:=W) (W:=B) (Subset.refl _)]

theorem five [DecidableEq I] {U W B D F : Finset I} (u : 0 < t) (h : t ≤ A.card)
    (e : ∀ x ∈ A,x ∈ U ∨ x ∈ W ∨ x ∈ B ∨ x ∈ D ∨ x ∈ F)
    (r : U.Nonempty → R S U) (s : W.Nonempty → R S W) (v : B.Nonempty → R S B)
    (z : D.Nonempty → R S D) (a : F.Nonempty → R S F) : Good R S (t/5) := by
  have k : A ⊆ U ∪ (W ∪ (B ∪ (D ∪ F))) := by
    intro x q
    simp only [mem_union]
    exact e x q
  by_contra d
  have p := small (by positivity) d r
  have q := small (by positivity) d s
  have y := small (by positivity) d v
  have m := small (by positivity) d z
  have n := small (by positivity) d a
  linarith only [p,q,y,m,n,h,mass2 k,mass2 (U:=W) (W:=B ∪ (D ∪ F)) (Subset.refl _),
    mass2 (U:=B) (W:=D ∪ F) (Subset.refl _),mass2 (U:=D) (W:=F) (Subset.refl _)]

end
end EpsNets3D.Transversals.Service
