module

public import EpsNetsAnalysis.Transversals.Remaining.EdgeSets
public import EpsNetsAnalysis.Transversals.NetGraph.Rest

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {v w : I} {D : I → I → ℝ} {S : Graph I}

def compulsory (D : I → I → ℝ) := edges (NetGraph.forced D)

def optional (D : I → I → ℝ) := pairs I \ compulsory D

def Loyal (D : I → I → ℝ) : Prop := ∀ t v, t ≠ v → D t t < D v t

theorem optional_pair (D : I → I → ℝ) (n : w ≠ v) :
    {v,w} ∈ compulsory D ∨ {v,w} ∈ optional D := by
  by_cases e : {v,w} ∈ compulsory D
  · exact .inl e
  exact .inr (mem_sdiff.mpr ⟨pair_iff.mpr (by simp [n.symm]),e⟩)

def navigate (a : Loyal D) : Task I where
  U := optional D
  simple := (pairs_simple _).mono sdiff_subset
  needs v K := ∀ t, t ≠ v → ∃ w, w ≠ v ∧ {v,w} ∈ compulsory D ∪ K ∧ D w t < D v t
  mono := by
    intro v S T h s t n
    obtain ⟨w,u,m,p⟩ := h t n
    exact ⟨w,u,union_subset_union (Subset.refl _) s m,p⟩
  full := by
    intro v t n
    refine ⟨t,n,?_,a _ _ n⟩
    rcases optional_pair D n with m|m
    · exact mem_union_left _ m
    exact mem_union_right _ (inc.mpr ⟨m,mem_insert_self _ _⟩)

theorem nav_four (a : Loyal D) (small : NetGraph.Small D) : (navigate a).four := by
  intro v
  obtain ⟨P,m⟩ := small v
  obtain ⟨q,row⟩ := NetGraph.plan_iff.mp m
  let J := (P.image (fun w => ({v,w} : Finset I))) ∩ incident (optional D) v
  have c : J.card ≤ 4 := (card_le_card inter_subset_left).trans (card_image_le.trans q)
  refine le_trans (Task.minimal (S:=J) (d:=navigate a) (v:=v) ⟨inter_subset_right,?_⟩) c
  intro t n
  obtain ⟨w,k,d⟩ := row.2 t n
  have b : w ≠ v := fun e => row.1 (e ▸ k)
  refine ⟨w,b,?_,d⟩
  rcases optional_pair D b with y|y
  · exact mem_union_left _ y
  have z : w ∈ P := (mem_union.mp k).resolve_left (fun r =>
    (mem_sdiff.mp y).2 (edges_iff.mpr r))
  exact mem_union_right _ (mem_inter.mpr ⟨mem_image.mpr ⟨w,z,rfl⟩,
    inc.mpr ⟨y,mem_insert_self _ _⟩⟩)

def install (D : I → I → ℝ) (S : Graph I) := network (compulsory D ∪ S)

theorem installation {a : Loyal D} (h : (navigate a).serve S) :
    NetGraph.good D (install D S) ∧
    NetGraph.cost (install D S) = NetGraph.cost (NetGraph.forced D) + S.card := by
  constructor
  · intro v
    refine ⟨(install D S).free v,fun t n => ?_⟩
    obtain ⟨w,b,r,u⟩ := h.2 v t n
    exact ⟨w,network_iff.mpr ⟨b,union_subset_union (Subset.refl _) (inc_sub _ _) r⟩,u⟩
  have dj : Disjoint (compulsory D) S := disjoint_left.mpr
    fun _ m q => (mem_sdiff.mp (h.1 q)).2 m
  rw [install,network_cost ((show Simple (compulsory D) from edges_simple _).join ((navigate a).simple.mono h.1)),
    card_union_of_disjoint dj,compulsory,edge_cost]

theorem residual {G : NetGraph.Graph I} (a : Loyal D) (h : NetGraph.good D G) :
    (navigate a).serve (edges (NetGraph.rest D G)) ∧
    NetGraph.cost (NetGraph.forced D) + (edges (NetGraph.rest D G)).card = NetGraph.cost G := by
  let J := NetGraph.rest D G
  refine ⟨⟨?_,?_⟩,?_⟩
  · intro e m
    have p := edges_simple J e m
    obtain ⟨v,t⟩ := card_pos.mp (show 0 < e.card by rw [p];decide)
    obtain ⟨w,u,rfl⟩ := (edges_simple J).other m t
    exact mem_sdiff.mpr ⟨pair_iff.mpr p,fun r =>
      (mem_sdiff.mp (edges_iff.mp m)).2 (edges_iff.mp r)⟩
  · intro v t n
    obtain ⟨w,r,u⟩ := (h v).2 t n
    have b : w ≠ v := fun e => G.free v (e ▸ r)
    refine ⟨w,b,?_,u⟩
    by_cases z : w ∈ (NetGraph.forced D).adj v
    · exact mem_union_left _ (edges_iff.mpr z)
    exact mem_union_right _ (inc.mpr ⟨edges_iff.mpr (mem_sdiff.mpr ⟨r,z⟩),mem_insert_self _ _⟩)
  rw [edge_cost]
  have c := NetGraph.split_cost h
  rw [← NetGraph.twice,← NetGraph.twice,← NetGraph.twice] at c
  omega

end
end EpsNets3D.Transversals.Stars
