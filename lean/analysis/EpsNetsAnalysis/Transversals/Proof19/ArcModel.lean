module

public import EpsNetsAnalysis.Transversals.Proof19.TrimRank

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : V → Space d} {s : V}

abbrev Arc (V : Type) := {e : V × V // e.1 ≠ e.2}

def graph (x : V → Space d) (e : Arc V) (z : Demands V) :=
  e.val.1 = z.1 ∧ dist (x e.val.2) (x z.2.val) < dist (x z.1) (x z.2.val)

def source (x : V → Space d) (s : V) (y z : Dest s) :=
  dist (x y.val) (x z.val) < dist (x s) (x z.val)

theorem drop_arcs (x : V → Space d) :
    DropOK (directed x) (fun e : Arc V => e.val) := by
  refine ⟨Subtype.val_injective,?_⟩
  rintro ⟨s,y⟩ z ⟨e,h⟩
  change s = z.1 at e
  subst s
  refine ⟨⟨(z.1,y),?_⟩,rfl⟩
  change z.1 ≠ y
  rintro rfl
  exact lt_irrefl _ h

theorem drop_self (x : V → Space d) (s : V) :
    DropOK (outgoing x s) (fun e : Dest s => e.val) := by
  refine ⟨Subtype.val_injective,fun y z h => ⟨⟨y,?_⟩,rfl⟩⟩
  rintro rfl
  exact lt_irrefl _ h

variable [Fintype V]

theorem graph_cost (b : Function.Injective x) :
    opt (graph x) = ∑ s, opt (outgoing x s) :=
  ((drop_arcs x).exact (feasible b)).trans (cost_eq b)

theorem source_cost (b : Function.Injective x) (s : V) :
    opt (source x s) = opt (outgoing x s) :=
  (drop_self x s).exact (fun j => ⟨_,direct b s j⟩)

end
end EpsNets3D.Transversals.Hard.Tower
