module

public import EpsNetsAnalysis.Transversals.PowerSlice.Exhaust
public import EpsNetsAnalysis.Transversals.TimeGrid.Assignment

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}

open BandCover
variable [Fintype I] [DecidableEq I] [DecidableEq J] {c : Design}

variable {V : I → ℝ}


theorem branch_nonempty (b : ℕ) : Nonempty (Branch b) :=
  ⟨⟨0,0,by simp,by simp,∅,∅,inferInstance,inferInstance,
    fun _ t => (Set.notMem_empty _ t).elim,fun _ t => (Set.notMem_empty _ t).elim⟩⟩

def Charted (X S A : Finset I) (V Y g : I → ℝ) (τ : ℝ) (b : ℕ) :=
  ∃ r s : Branch b,∃ o a ξ,Chart X S A V Y g τ b r s o a ξ

theorem collate (fit : Fit c b N (w*2)) (u : 1 ≤ w) (dim : 4 ≤ d)
    (n : X.card ≤ N) (e : 0 < τ) (r : Diameter X g c.D)
    (mon : ∀ p ∈ X,∀ q ∈ X,V p ≤ V q → g p ≤ g q)
    (s : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,Strict P (G j))
    (y : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Charted X (G j) (A₀ j) V Y g τ b) :
    TimeGrid.Budget G Y₁ c.L c.M (c.allFee d b w τ*X.card) := by
  have := branch_nonempty b
  have a (j) (z : j ∈ TimeGrid.queries Y₁ c.L) :
      ∃ r s : Branch b,∃ o a ξ,Chart X (G j) (A₀ j) V Y g τ b r s o a ξ := by
    obtain ⟨i,t,l⟩ := TimeGrid.query.mp z
    exact (y i t j l).2.2
  choose! B C o a₀ ξ h using a
  exact exhaust fit u dim n e r mon s (fun i t j l =>
    ⟨(y i t j l).1,(y i t j l).2.1,h _ (TimeGrid.query.mpr ⟨i,t,l⟩)⟩)

end
end EpsNets3D.Transversals.PowerSlice
