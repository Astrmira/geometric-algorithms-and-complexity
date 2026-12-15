module

public import EpsNetsAnalysis.Transversals.Fan.Count
public import EpsNetsAnalysis.Transversals.Service.Marks
public import EpsNetsAnalysis.Transversals.Vander.Panel

@[expose] public section

namespace EpsNets3D.Transversals.Fan
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {U A S : Finset I} {p q x y : I} {V Y : I → ℝ}
  {b i j k l B H : ℕ} {a : ℝ}

open PowerSlice CurveOrder Service Shallow
variable {n N m : ℕ} {P : I → Test m} {c : Design} {w u : ℝ} {F : Vander.Panel b}


def Front (U : Finset I) (V Y : I → ℝ) (B H n : ℕ) : Class I :=
  fun S A => ∃ k,∃ r : Branch n,SupportsRight (earlier U V B H k) S Y V r ∧
    A ⊆ earlier U V B H k ∧ ∀ x ∈ A,r.accepts (Y x) (V x)

def frontFee (c : Design) (m n : ℕ) (w u : ℝ) :=
  c.M*(c.L*Occurrences.chargeRate m (length n) c.L w u)

theorem front [Fintype I] [DecidableEq I] (e : 0 < n) (dim : 4 ≤ m)
    (l : U.card ≤ 2^c.L) (a : 0 < w) (t : 0 ≤ u)
    (q : (H+1:ℝ)*B ≤ exp u) (V Y : I → ℝ) :
    Rate P (Front U V Y B H n) c.L c.M w (frontFee c m n w u*U.card) := by
  intro J _ G Q h
  apply TimeGrid.Budget.constant (C:=Occurrences.chargeRate m (length n) c.L w u*U.card)
    _ (by unfold frontFee;exact le_of_eq (by ring))
  intro i z
  have := branch_nonempty n
  have r (j) (p : j ∈ Q i) : ∃ k,∃ r : Branch n,
      Dense (earlier U V B H k) (G j) Y V r (2^i/w) := by
    obtain ⟨A,u,k,r,v,s,b⟩ := (h i z j p).2.2
    exact ⟨k,r,v,A,s,u,b⟩
  choose! k r s using r
  apply prefixes (k:=k) (Z:=earlier U V B H) dim e l (fun _ t => (h i z _ t).1)
    a t (fun _ _ => earlier_sub) _ s
  exact (earlier_quantity ..).trans (mul_le_mul_of_nonneg_right q (Nat.cast_nonneg _))

end
end EpsNets3D.Transversals.Fan
