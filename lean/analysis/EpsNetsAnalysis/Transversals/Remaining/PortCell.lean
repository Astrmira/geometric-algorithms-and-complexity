module

public import EpsNetsAnalysis.Transversals.Remaining.WireWord
public import EpsNetsAnalysis.Transversals.Remaining.Puncture
public import EpsNetsAnalysis.Transversals.Remaining.WireGirth

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

abbrev CellV (g : ℕ) := Side g ⊕ (Pin × (Side g ⊕ Unit))
abbrev CellE (g : ℕ) := Hole g ⊕ (Pin × (Side g ⊕ Unit))

def port (g : ℕ) (a : Pin) : CellV g := .inr (a,.inr ())
def node (a : Pin) (v : Side g) : CellV g := .inr (a,.inl v)
def baseRow (a : Pin) (r : Side g) : CellE g := .inr (a,.inl r)
def hinge (g : ℕ) (a : Pin) : CellE g := .inr (a,.inr ())

def cell (g : ℕ) : Tri (CellV g) (CellE g)
  | .inl r => fun j => .inl (wire g r.val j)
  | .inr (a,.inl r) => fun j => .inr (a,splitCheck g r j)
  | .inr (a,.inr _) => ![node a (knot g),port g a,.inl (wire g (origin g) a)]

theorem cell_card (g : ℕ) : Fintype.card (CellV g) = 12*sheets g + 3 ∧
    Fintype.card (CellE g) = 12*sheets g + 2 := by
  have u := hole_card g
  simp only [CellV,CellE,Fintype.card_sum,Fintype.card_prod,Fintype.card_unit,
    Fintype.card_fin]
  unfold sheets at *
  omega

theorem split_inj (r : Side g) : Function.Injective (splitCheck g r) := by
  intro i j e
  unfold splitCheck at e
  by_cases a : r = origin g ∧ i = 0 <;> by_cases b : r = origin g ∧ j = 0
  · exact a.2.trans b.2.symm
  · rw [ite_eq_left a,ite_eq_right b] at e; cases e
  · rw [ite_eq_right a,ite_eq_left b] at e; cases e
  rw [ite_eq_right a,ite_eq_right b] at e
  exact wire_inj r (Sum.inl.inj e)

theorem port_inj (g : ℕ) : Function.Injective (port g) :=
  fun _ _ e => congrArg Prod.fst (Sum.inr.inj e)

theorem cell_inj (r : CellE g) : Function.Injective (cell g r) := by
  rintro i j t
  rcases r with r|⟨a,r|_⟩
  · exact wire_inj _ (Sum.inl.inj t)
  · exact split_inj _ (congrArg Prod.snd (Sum.inr.inj t))
  fin_cases i <;> fin_cases j <;> first | rfl | cases t

end
end EpsNets3D.Transversals.LongGap
