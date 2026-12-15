module

public import EpsNetsAnalysis.Transversals.Proof19.Directed

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : V → Space d} {s : V}

variable [Fintype V]

theorem pack_card (p : V → Finset V) : (pack p).card = ∑ s, (p s).card := by
  rw [pack,card_filter,Fintype.sum_prod_type]
  simp

theorem split_count (B : Finset (V × V)) : B.card = ∑ s, (layer B s).card := by
  have r : pack (layer B) = B := by ext e;simp
  exact (congrArg Finset.card r.symm).trans (pack_card _)

theorem cost_eq (g : Function.Injective x) :
    opt (directed x) = ∑ s, opt (outgoing x s) := by
  have h (s : V) : Solvable (outgoing x s) := fun z => ⟨_,direct g s z⟩
  choose p a r using fun s => (h s).attains
  obtain ⟨B,b,e⟩ := (feasible g).attains
  apply le_antisymm
  · apply (pack_ok a).opt_le.trans
    simp [pack_card,r]
  rw [←e,split_count]
  exact sum_le_sum fun s _ => (layer_ok b s).opt_le

omit [Fintype V] in
theorem unlooped {B : Finset (V × V)} (b : Cover (directed x) B) :
    Cover (directed x) (B.filter fun e => e.1 ≠ e.2) := by
  intro z
  obtain ⟨⟨s,y⟩,r,p,q⟩ := b z
  refine ⟨(s,y),mem_filter.mpr ⟨r,?_⟩,p,q⟩
  change s ≠ y
  intro c
  have e : y = z.1 := c.symm.trans p
  change step x z.1 y _ at q
  rw [e] at q
  exact lt_irrefl _ q

end
end EpsNets3D.Transversals.Hard.Tower
