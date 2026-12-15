module

public import EpsNetsAnalysis.Transversals.Remaining.Payment

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {D : I → I → ℝ} {X Y Z G : NetGraph.Graph I} {r : ℕ}

def cheaper (X Y : NetGraph.Graph I) :=
  if NetGraph.cost X ≤ NetGraph.cost Y then X else Y

theorem cheaper_works (x : NetGraph.good D X) (y : NetGraph.good D Y) :
    NetGraph.good D (cheaper X Y) := by unfold cheaper;split <;> assumption

theorem cheaper_cost (X Y : NetGraph.Graph I) :
    NetGraph.cost (cheaper X Y) = min (NetGraph.cost X) (NetGraph.cost Y) := by
  unfold cheaper
  split
  next h => exact (min_eq_left h).symm
  next h => exact (min_eq_right (le_of_not_ge h)).symm

def joint (a : Loyal D) (Z : NetGraph.Graph I) (r : ℕ) :=
  cheaper Z (cheaper (install D ((navigate a).saved (16*r))) (install D ((navigate a).filled r)))

theorem joint_solution (a : Loyal D) (f : (navigate a).four) (p : 0 < r)
    (z : NetGraph.good D Z) (cap : NetGraph.cost Z ≤ 6 * NetGraph.cost (NetGraph.forced D))
    (g : NetGraph.good D G) :
    NetGraph.good D (joint a Z r) ∧
    (NetGraph.cost (joint a Z r) : ℝ) ≤ ratio r * NetGraph.cost G := by
  let d := navigate a
  let S := edges (NetGraph.rest D G)
  obtain ⟨h,eq⟩ := residual a g
  have f' : d.four := f
  have h' : d.serve S := h
  obtain ⟨x,c,u⟩ := Task.blocks (m:=16*r) (by omega) f'
    (show d.tight S ⊆ d.U from (filter_subset _ _).trans h'.1) (Task.tight_good h')
  obtain ⟨y,b,t⟩ := Task.stars f' r (Task.witness_valid h')
  have i := installation (a:=a) x
  have j := installation (a:=a) y
  refine ⟨cheaper_works z (cheaper_works i.1 j.1),?_⟩
  have sum := Task.baseline h'
  have cost : NetGraph.cost (joint a Z r) =
      min (NetGraph.cost Z) (min (NetGraph.cost (NetGraph.forced D) + (d.saved (16*r)).card)
        (NetGraph.cost (NetGraph.forced D) + (d.filled r).card)) := by
    unfold joint
    rw [cheaper_cost,cheaper_cost,i.2,j.2]
  rw [← eq,Nat.cast_add]
  apply joint_price p _ _ _ (Task.bonus f' h') (Task.fifth f' h') u t <;> omega

theorem zero_budget [Subsingleton I] (G : NetGraph.Graph I) : NetGraph.cost G = 0 := by
  have m (x : I) : G.adj x = ∅ := eq_empty_iff_forall_notMem.mpr
    (fun j => by rw [Subsingleton.elim j x]; exact G.free x)
  simp [NetGraph.cost,NetGraph.total,NetGraph.mass,m]

theorem sparse_cap (D : I → I → ℝ) (z : NetGraph.cost Z ≤ 3 * Fintype.card I) :
    NetGraph.cost Z ≤ 6 * NetGraph.cost (NetGraph.forced D) := by
  rcases subsingleton_or_nontrivial I with h|h
  · rw [zero_budget]; exact Nat.zero_le _
  have v := NetGraph.forced_lower D
  rw [← NetGraph.twice] at v
  omega

end
end EpsNets3D.Transversals.Stars
