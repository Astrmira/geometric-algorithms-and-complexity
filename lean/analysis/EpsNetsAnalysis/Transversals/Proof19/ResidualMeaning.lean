module

public import EpsNetsAnalysis.Transversals.Proof19.ResidualRow

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph
variable {P : List Pt} {s t x y u : Pt}

abbrev Site (P : List Pt) := {p : Pt // p ∈ P.toFinset}

def rangeDist (P : List Pt) (x y : Site P) := dist (point x.val) (point y.val)

theorem strict (P : List Pt) (x y : Site P) (e : x ≠ y) : rangeDist P y y < rangeDist P x y := by
  rw [rangeDist,rangeDist,dist_self]
  exact dist_pos.mpr (point_inj.ne (fun k => e (Subtype.ext k)))

theorem skipped {x y : Site P} (h : optional P x.val y.val) : ¬close (rangeDist P) x y := by
  rintro ⟨_,f⟩
  obtain ⟨u,b,g,z⟩ := h
  exact (closer _ _ _ |>.mp z).not_ge (f ⟨u,List.mem_toFinset.mpr b⟩
    (by intro a;exact g (congrArg Subtype.val a)))

theorem not_forced {x y z : Site P} (r : live P x.val z.val)
    (n : improves x.val y.val z.val) :
    ∃ G : Graph (Site P), good (rangeDist P) G ∧ y ∉ G.adj x := by
  have p := r.2.2.2 y.val (List.mem_toFinset.mp y.property) n
  have e : x ≠ y := by rintro rfl;exact lt_irrefl _ n
  exact ⟨Missing x y,good_missing (strict P) e (skipped p.1) (skipped p.2.1),
    by simp [Missing]⟩

end
end EpsNets3D.Transversals.Hard.Cut
