module

public import EpsNetsAnalysis.Transversals.Sphere16.Integer
public import EpsNetsAnalysis.Transversals.Sphere16.Volume
public import EpsNetsAnalysis.Transversals.Transfer16.Strict

@[expose] public section

namespace EpsNets3D.Transversals.Sphere16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16 Fusion16
variable {V Y I J G B A : Type} {d l n g : ℕ} {H : ℝ}

open Transfer16

theorem directions {A : Finset (Space l)} (c : Strict A) (b : g ≤ A.card) :
    Nonempty (Separation (Fin g) (Fin l)) := by
  obtain ⟨u⟩ : Nonempty (Fin g ↪ ↥A) :=
    Function.Embedding.nonempty_of_card_le (by rwa [Fintype.card_coe,Fintype.card_fin])
  let z (i : Fin g) (k : Fin l) := (u i).val k
  have t (i j : Fin g) : margin (z i) (z j) = 1 - dist (u i).val (u j).val ^2 := by
    rw [dist_eq_norm,norm_sub_sq_real,←real_inner_self_eq_norm_sq,
      c.unit _ (u j).property,inner_sum,inner_sum]
    dsimp only [margin,dot,z]
    ring
  have a (i j : Fin g) (e : i=j) : 0 < margin (z i) (z j) := by
    subst j
    rw [t,dist_self]
    norm_num
  have q (i j : Fin g) (e : i ≠ j) : margin (z i) (z j) < 0 := by
    have k := c.sep _ (u i).property _ (u j).property (fun h => e (u.injective (Subtype.ext h)))
    rw [t]
    nlinarith
  obtain ⟨P,r⟩ := stretch (R:=Eq) z a q
  exact ⟨⟨P,fun i => r.accepted i i rfl,fun i j e => r.rejected i j e⟩⟩

variable {R : I → J → Prop} [Fintype I] [Fintype J] [Nonempty J] [Fintype A]

/-- 允许任意严格球面码，整数化不需要额外一维。 -/
theorem spherical (T : Transfer16.Matrix R A H) (p : Solvable R) (b : opt R ≤ g)
    {Z : Finset (Space l)} (c : Strict Z) (w : g ≤ Z.card) (s : Fintype.card A + 1 + l ≤ d) :
    ∃ P : Item I (Fin g) J → Space d, Function.Injective P ∧ Valid P ∧
      (∀ i j,∃ z : ℤ,P i j=z) ∧ Eucl P = copy R (Fin g) ∧
      opt (Eucl P) = opt R ∧ lp (Eucl P) = lp R := by
  obtain ⟨W⟩ := directions c w
  have e : Fintype.card (Transfer16.Axis A (Fin l)) ≤ d := by simpa [Transfer16.Axis] using s
  obtain ⟨P,i,h,u⟩ := strict_integral (vector T W) (show 0 < d by omega) e
    (fun i j => (relation T W i j).mpr) (negative T W)
  have t : opt R ≤ Fintype.card (Fin g) := by rwa [Fintype.card_fin]
  refine ⟨P,i,?_,h,u,?_,?_⟩
  · intro x l
    have a : Eucl P x x := by rw [u];exact diagonal ..
    simp [Eucl,edge,l] at a
  · rw [u,integral p t]
  rw [u,fractional p t]

theorem capacity (T : Transfer16.Matrix R A H) (p : Solvable R) (b : opt R ≤ g)
    (a : 0 < l) (w : (g:ℝ) ≤ (√((4:ℝ)/3))^l) (s : Fintype.card A + 1 + l ≤ d) :
    ∃ P : Item I (Fin g) J → Space d, Function.Injective P ∧ Valid P ∧
      (∀ i j,∃ z : ℤ,P i j=z) ∧ Eucl P = copy R (Fin g) ∧
      opt (Eucl P) = opt R ∧ lp (Eucl P) = lp R := by
  obtain ⟨Z,c,f⟩ := strict_code a
  exact spherical T p b c (Nat.cast_le.mp (w.trans f)) s

end
end EpsNets3D.Transversals.Sphere16
