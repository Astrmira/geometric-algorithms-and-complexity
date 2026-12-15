module

public import EpsNetsAnalysis.Transversals.Proof19.TowerGraph

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {I J K V : Type} {d t : ℕ} {E : Exp I} {R : I → J → Prop}
  {x : Node I J K → Space d} {s : V}
variable [Fintype I] [Fintype J] [Fintype K]

variable [Nonempty J]

theorem Rule.source_lift (b : Rule R x) (v : Solvable R) (u : 0 < t) (w : Relax R t true E)
    (r : K) :
    opt (source x (sol r)) = opt R+1 ∧
    ∃ G, Relax (source x (sol r)) t true G ∧ 0 < G cost ∧ G cost ≤ E cost+1 := by
  have h := Send.lift simple_sol (b.copy r) w
  have y := (drop_self x (sol r)).moment h
  refine ⟨(source_cost b.distinct _).trans (b.exact v r),_,y,?_,?_⟩
  · exact positive u y ⟨hub,sol_hub _⟩
  exact ((drop_self x (sol r)).cheaper u h).trans (sol_cost w.toState).le

theorem Rule.graph_lift [Nonempty K] (b : Rule R x) (u : 0 < t) (w : Relax R t true E) :
    ∃ G, Relax (graph x) t true G ∧ 0 < G cost ∧
      G cost ≤ ((Fintype.card (Block I J):ℝ)^2 + Fintype.card K) +
        Fintype.card K * (E cost+1) := by
  have h := b.graph_moment w
  have y := (drop_arcs x).moment h
  refine ⟨_,y,positive u y ⟨sol (Classical.arbitrary K),hub,sol_hub _⟩,?_⟩
  exact ((drop_arcs x).cheaper u h).trans (price w.toState).le

omit [Nonempty J] in
theorem Rule.cheapest [Nonempty K] (b : Rule R x) (v : Solvable R)
    {A : Finset (Arc (Node I J K))} (h : Cover (graph x) A) :
    ∃ r : K, ∃ S, Cover R S ∧ S.card + 1 ≤ (layer (A.image Subtype.val) (sol r)).card ∧
      Fintype.card K * (layer (A.image Subtype.val) (sol r)).card ≤ A.card := by
  let U := A.image Subtype.val
  have a : Cover (directed x) U := fun z => by
    obtain ⟨y,q,e⟩ := h z
    exact ⟨_,mem_image_of_mem _ q,e⟩
  obtain ⟨r,_,m⟩ := exists_min_image univ (fun r => (layer U (sol r)).card) univ_nonempty
  obtain ⟨S,l,q⟩ := b.extract r (layer_ok a _) v
  refine ⟨r,S,l,q,?_⟩
  apply le_trans _ (show U.card ≤ A.card from card_image_le)
  rw [split_count,Fintype.sum_sum_type]
  apply le_add_left
  simpa only [sum_const,card_univ,smul_eq_mul,sol,U] using
    (sum_le_sum (s:=univ) (fun i a => m i a))

end
end EpsNets3D.Transversals.Hard.Tower
