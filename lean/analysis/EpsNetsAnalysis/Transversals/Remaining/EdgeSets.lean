module

public import EpsNetsAnalysis.Transversals.Remaining.JointPrice
public import EpsNetsAnalysis.Transversals.NetGraph.Forced

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S T : Graph I} {v w : I} {G : NetGraph.Graph I}

def network (S : Graph I) : NetGraph.Graph I where
  adj v := univ.filter fun w => w ≠ v ∧ {v,w} ∈ S
  symm := by
    intro i j
    simp [ne_comm, pair_comm]
  free := by simp

theorem network_iff : w ∈ (network S).adj v ↔ w ≠ v ∧ {v,w} ∈ S := by simp [network]

def pairs (I : Type) [Fintype I] := (menus (univ : Finset I) 2).filter (fun e => e.card = 2)

theorem pair_iff {e : Finset I} : e ∈ pairs I ↔ e.card = 2 := by
  rw [pairs,mem_filter,menu_spec]
  exact ⟨And.right,fun a => ⟨⟨subset_univ _,a.le⟩,a⟩⟩

theorem pairs_simple (I : Type) [Fintype I] : Simple (pairs I) :=
  fun _ => pair_iff.mp

theorem pairs_size (I : Type) [Fintype I] : (pairs I).card ≤ (Fintype.card I + 1)^2 :=
  (card_filter_le _ _).trans (by simpa using menu_size (univ : Finset I) 2)

def edges (G : NetGraph.Graph I) := (pairs I).filter
  fun e => ∀ v ∈ e, ∀ w ∈ e, w ≠ v → w ∈ G.adj v

theorem edges_simple (G : NetGraph.Graph I) : Simple (edges G) :=
  (pairs_simple _).mono (filter_subset _ _)

theorem edges_iff : {v,w} ∈ edges G ↔ w ∈ G.adj v := by
  rw [edges,mem_filter,pair_iff]
  constructor
  · rintro ⟨c,h⟩
    have t : w ≠ v := fun e => by simp [e] at c
    exact h v (by simp) w (by simp) t
  intro u
  have t : v ≠ w := fun e => G.free v (e.symm ▸ u)
  refine ⟨by simp [t],?_⟩
  intro i mi j mj n
  rw [mem_insert,mem_singleton] at mi mj
  rcases mi with rfl|rfl <;> rcases mj with rfl|rfl <;>
    first | exact (n rfl).elim | exact u | exact (G.symm _ _).mp u

theorem network_back (G : NetGraph.Graph I) (v : I) :
    (network (edges G)).adj v = G.adj v := by
  ext w
  rw [network_iff,edges_iff]
  exact ⟨And.right,fun m => ⟨fun e => G.free v (e ▸ m),m⟩⟩

theorem row_count (s : Simple S) (v : I) :
    ((network S).adj v).card = (incident S v).card := by
  let F := fun w => ({v,w} : Finset I)
  have eq : incident S v = ((network S).adj v).image F := by
    ext e
    constructor
    · intro m
      obtain ⟨u,q⟩ := inc.mp m
      obtain ⟨w,n,rfl⟩ := s.other u q
      exact mem_image.mpr ⟨w,network_iff.mpr ⟨n,u⟩,rfl⟩
    rintro m
    obtain ⟨w,u,rfl⟩ := mem_image.mp m
    exact inc.mpr ⟨(network_iff.mp u).2,mem_insert_self _ _⟩
  rw [eq]
  symm
  apply card_image_of_injOn
  intro x a y _ t
  have u : x ∈ F y := by rw [← t];simp [F]
  exact mem_singleton.mp ((mem_insert.mp u).resolve_left (network_iff.mp a).1)

theorem network_cost (s : Simple S) : NetGraph.cost (network S) = S.card := by
  have t := NetGraph.twice (network S)
  unfold NetGraph.total NetGraph.mass at t
  simp_rw [row_count s] at t
  have k := s.total
  omega

theorem edge_cost (G : NetGraph.Graph I) : (edges G).card = NetGraph.cost G := by
  rw [← network_cost (edges_simple G)]
  simp [NetGraph.cost,NetGraph.total,NetGraph.mass,network_back]

end
end EpsNets3D.Transversals.Stars
