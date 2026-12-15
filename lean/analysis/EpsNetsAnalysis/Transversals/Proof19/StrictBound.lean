module

public import EpsNetsAnalysis.Transversals.Proof19.Gabriel
public import EpsNetsAnalysis.Transversals.NetGraph.Bounds
public import EpsNetsAnalysis.Transversals.Remaining.DiskFinal

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph

variable {I : Type} [Fintype I] {P : I → ℂ}

theorem cost_pos {d : I → I → ℝ} {G : Graph I} (n : 3 ≤ Fintype.card I) (g : good d G) :
    0 < NetGraph.cost G := by
  let : Nontrivial I := Fintype.one_lt_card_iff_nontrivial.mp (by omega)
  have h : Fintype.card I ≤ NetGraph.total G :=
    (forced_lower d).trans (mass_le (mandatory g))
  unfold NetGraph.cost;omega

theorem strict_plane (n : 3 ≤ Fintype.card I) (h : Function.Injective P) :
    good (metric P) (solve h) ∧
    ∀ G : Graph I, good (metric P) G → 7*NetGraph.cost (solve h) < 12*NetGraph.cost G := by
  obtain ⟨a,r,_⟩ := NetGraph.plane h
  refine ⟨a,fun G g => ?_⟩
  have := cost_pos n g
  have := r G g
  omega

theorem strict_disk (n : 3 ≤ Fintype.card I) (h : Choice.DiskSites P) :
    good (Choice.hypCost P) h.graph ∧
    ∀ G : Graph I, good (Choice.hypCost P) G → 7*NetGraph.cost h.graph < 12*NetGraph.cost G := by
  obtain ⟨a,r⟩ := h.approximation
  refine ⟨a,fun G g => ?_⟩
  have := cost_pos n g
  have := r G g
  omega

theorem balance {x y n o : ℕ} (h : 2*x+n ≤ 4*o) (f : y+6 ≤ 3*n) :
    7 * min x y < 12*o := by omega

end
end EpsNets3D.Transversals.Hard.Cut
