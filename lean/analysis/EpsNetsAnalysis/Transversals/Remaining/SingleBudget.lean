module

public import EpsNetsAnalysis.Transversals.Remaining.BudgetGap

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

variable {n k h : ℕ}

def unitCage (k : ℕ) : Cage 1 k Empty Unit where
  root _ := 0
  tag _ := 0
  cap := 0
  nonneg := le_rfl
  root_le _ := sq_nil.le
  tag_le _ := sq_nil.le
  order i j u q := by have : i = u := Subsingleton.elim _ _;subst i;exact (lt_irrefl _ q).elim
  protect i _ _ := ⟨(),fun u ne _ => (ne (Subsingleton.elim _ _)).elim⟩

def single (g : Input n k) (r : Copies k h) : Layout 1 n k h Empty Unit :=
  ⟨g,r,unitCage k⟩

theorem copies_exist (p : 0 < h) (z : k+1 ≤ 2^h) : Nonempty (Copies k h) := by
  obtain ⟨w,a⟩ := labels p z
  exact ⟨⟨w,a,p⟩⟩

theorem single_budget (g : Input n k) (q : 0 < k) (r : Copies k h) :
    let P := (single g r).place
    Fintype.card ((Axis h ⊕ Empty) ⊕ Unit) = 11+8*h ∧
    Function.Injective P ∧ NoTies P ∧
    (g.clique ↔ SingleYes (metricZ P) (.inl 0) k) := by
  intro P
  have e : adj (0 : Fin 1) = ∅ := by
    apply eq_empty_of_forall_notMem
    intro i t
    exact different t (Subsingleton.elim _ _)
  refine ⟨by rw [axis_size];simp,untie_injective _,unique_pairs _,?_⟩
  have z := (single g r).root_upper q
  constructor
  · intro m
    simpa only [e,card_empty,zero_add] using z m 0
  rintro ⟨S,t,b⟩
  exact (single g r).root_lower t (by simpa only [e,card_empty,zero_add] using b)

end
end EpsNets3D.Transversals.Parametric
