module

public import EpsNetsAnalysis.Transversals.Turns.Full
public import EpsNetsAnalysis.Transversals.Turns.Lift
public import EpsNetsAnalysis.Transversals.BandCover.Transfer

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

open PowerSlice Shallow
variable {N m B H : ℕ} {c : Design} {u : ℝ} {P₀ : I → Test m}

open BandCover
variable {R : J → I → Prop}


def Represents (R : J → I → Prop) (V Y : I → ℝ) (b : ℕ) :=
  ∀ j,∃ P Q : ℝ[X],P.natDegree ≤ b ∧ Q.natDegree ≤ b ∧
    ∀ x,R j x ↔ P.eval (V x)+Q.eval (Y x)<0

theorem bands [Fintype I] [DecidableEq I] [DecidableEq J] {G : J → Finset I}
    (f : Controls c b n N B H u) (a : Fintype.card I=N)
    (g : Vander.Spread univ V c.D) (h : Vander.Spread univ Y c.D)
    (e : Represents (fun j x => x ∈ G j) V Y b) (T : Finset J) :
    TimeGrid.Budget G (band G T) c.L c.M (bill c (dimension b) b n H u*N) := by
  have d : 4 ≤ dimension b := by unfold dimension;have := f.positive;omega
  have s : (univ : Finset I).card=N := (card_univ).trans a
  rw [←s]
  apply full (P₀:=tests V Y b) f d s.le g h J
  intro i _ j t
  obtain ⟨_,l,z⟩ := in_band.mp t
  obtain ⟨P,Q,p,q,r⟩ := e j
  refine ⟨strict p q r,by exact_mod_cast z.le,G j,?_,subset_univ _,Subset.refl _,P,Q,p,q,
    fun x _ => r x⟩
  rw [div_one]
  exact_mod_cast l

theorem labelled [Fintype I] [DecidableEq I] {G : J → Finset I}
    (f : Controls c b n N B H u) (a : Fintype.card I=N)
    (g : Vander.Spread univ V c.D) (h : Vander.Spread univ Y c.D)
    (e : Represents (fun j x => x ∈ G j) V Y b) :
    c.M*BandCover.total G N ≤ 2*(bill c (dimension b) b n H u*N) := by
  obtain ⟨T,z⟩ := BandCover.finite G
  exact costs z (fun _ => (card_le_univ _).trans_eq a) f.cap f.fit.regime.pos.le
    (bands f a g h e T)

theorem sub_spread {D : ℕ} (e : Vander.Spread U V D) :
    Vander.Spread univ (fun x : U => V x) D :=
  fun _ _ _ _ _ _ _ _ => e _ (Subtype.property _) _ (Subtype.property _)
    _ (Subtype.property _) _ (Subtype.property _)

/-- 保留全部查询及每个整数门限，允许不同标号映到同一坐标。 -/
theorem integral (f : Controls c b n N B H u) (v : 0 < N) (a : U.card=N)
    (g : Vander.Spread U V c.D) (h : Vander.Spread U Y c.D) (e : Represents R V Y b) :
    c.M*(∑ r ∈ Icc 1 N,(smallestStrongNet R ((r:ℝ)/N) U:ℝ)) ≤
      2*(bill c (dimension b) b n H u*N) := by
  apply transfer v a R f.cap f.fit.regime.pos.le
  apply bands f (by simpa using a) (sub_spread g) (sub_spread h)
  intro j
  obtain ⟨P,Q,p,q,t⟩ := e j
  exact ⟨P,Q,p,q,fun x => trace_in.trans (t x.val)⟩

end
end EpsNets3D.Transversals.Turns
