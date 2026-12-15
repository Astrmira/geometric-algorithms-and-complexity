module

public import EpsNetsAnalysis.Transversals.Remaining.PortCell

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

theorem split_mass (a : Pin) (f : CellV g → ℕ) :
    (∑ r : Side g, ∑ j, f (cell g (baseRow a r) j)) + f (node a (knot g)) =
    3*(∑ v : Side g, f (node a v)) + f (port g a) := by
  let x := fun r => ∑ j, f (cell g (baseRow a r) j)
  let y := fun r => ∑ j, f (node a (wire g r j))
  have e : ∑ r : Hole g, x r.val = ∑ r : Hole g, y r.val := by
    apply sum_congr rfl
    intro r _
    simp [x,y,baseRow,cell,splitCheck,r.property,node]
  have b : x (origin g) + f (node a (knot g)) = y (origin g) + f (port g a) := by
    unfold x y
    rw [slots,slots]
    simp [cell,baseRow,splitCheck,port,node,knot]
    omega
  have h : ∑ r, y r = 3*∑ v, f (node a v) := regular_wire g (fun v => f (node a v))
  rw [← h]
  change (∑ r, x r) + _ = _
  rw [← puncture x,← puncture y,e]
  omega

theorem hinge_mass (a : Pin) (f : CellV g → ℕ) :
    (∑ r : Side g ⊕ Unit, ∑ j, f (cell g (.inr (a,r)) j)) + f (port g a) =
    3*(∑ v : Side g ⊕ Unit, f (.inr (a,v))) + f (.inl (wire g (origin g) a)) := by
  rw [Fintype.sum_sum_type,Fintype.sum_sum_type,Fintype.sum_unique (ι:=Unit),Fintype.sum_unique (ι:=Unit)]
  rw [slots (fun j => f (cell g (.inr (a,Sum.inr default)) j))]
  change (∑ r, ∑ j, f (cell g (baseRow a r) j)) +
    (f (node a (knot g)) + (f (port g a) + f (.inl (wire g (origin g) a)))) + f (port g a) =
    3*((∑ v, f (node a v)) + f (port g a)) + _
  have := split_mass a f
  omega

theorem cell_mass (f : CellV g → ℕ) :
    (∑ r, ∑ j, f (cell g r j)) + (∑ a, f (port g a)) = 3*∑ v, f v := by
  have e := sum_congr (rfl : (univ : Finset Pin)=univ) fun a _ => hinge_mass a f
  rw [sum_add_distrib,sum_add_distrib,← mul_sum] at e
  have p := puncture (g:=g) (fun r => ∑ j, f (.inl (wire g r j)))
  rw [regular_wire g (fun x => f (.inl x))] at p
  rw [Fintype.sum_sum_type,Fintype.sum_prod_type,Fintype.sum_sum_type (f:=f),
    Fintype.sum_prod_type (f:=fun x : Pin × (Side g ⊕ Unit) => f (.inr x))]
  have h : (∑ r : Hole g, ∑ j, f (cell g (.inl r) j)) =
      ∑ r : Hole g, ∑ j, f (.inl (wire g r.val j)) := rfl
  rw [h]
  omega

end
end EpsNets3D.Transversals.LongGap
