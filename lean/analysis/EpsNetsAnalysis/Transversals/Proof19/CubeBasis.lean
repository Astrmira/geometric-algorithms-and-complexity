module

public import EpsNetsAnalysis.Transversals.Rank.Budget
public import EpsNetsAnalysis.Transversals.Rank.Push
public import EpsNetsAnalysis.Transversals.Rank.Value
public import Mathlib.FieldTheory.Finite.Basic

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I]

/-- 在每个子集上取值，按严格包含归纳，得到布尔单项式的线性无关性。 -/
theorem independent : LinearIndependent ℝ (X (I:=I)) := by
  apply Fintype.linearIndependent_iff.mpr
  intro a e S
  induction S using Finset.strongInductionOn with
  | _ S ih =>
    have u := congrFun e S
    simp only [Fintype.sum_apply,Pi.smul_apply,smul_eq_mul,Pi.zero_apply] at u
    rw [sum_eq_single_of_mem S (mem_univ S)] at u
    · simpa [X] using u
    intro T _ t
    by_cases v : T ⊆ S
    · rw [ih T (Finset.ssubset_iff_subset_ne.mpr ⟨v,t⟩),zero_mul]
    simp [X,v]

def monomials (I : Type) [Fintype I] : Module.Basis (Finset I) ℝ (Act I) :=
  basisOfLinearIndependentOfCardEqFinrank independent (Module.finrank_pi ℝ).symm

theorem mono_eq (S : Finset I) : monomials I S = X S := by
  rw [monomials,coe_basisOfLinearIndependentOfCardEqFinrank]

theorem extend (P : Act I → Prop) (m : ∀ S, P (X S))
    (add : ∀ f g, P f → P g → P (f+g)) (sc : ∀ c : ℝ, ∀ f, P f → P (c • f)) (f : Act I) :
    P f := by
  have z : P 0 := by simpa using sc 0 _ (m ∅)
  have step (s : Finset (Finset I)) : P (∑ S ∈ s, (monomials I).repr f S • monomials I S) := by
    induction s using Finset.induction_on with
    | empty => simpa using z
    | insert S s t ih =>
      rw [sum_insert t,mono_eq]
      exact add _ _ (sc _ _ (m S)) ih
  simpa using step univ

end
end EpsNets3D.Transversals.Hard.Code
