module

public import EpsNetsAnalysis.Transversals.Remaining.HitSum

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S : Graph I} {d : Stars.Task I} {B : ℕ}

def paired (d : Stars.Task I) (S : Graph I) := S.filter fun e => e ⊆ low d S
def major (d : Stars.Task I) := univ.filter fun v => 2 ≤ d.r v
def others (d : Stars.Task I) (S : Graph I) :=
  (univ \ major d).filter fun v => 0 < d.surplus S v

theorem apart_low (s : d.serve S) :
    low d S ⊆ vertices (paired d S) ∪ claimed d (major d) (incident S) ∪
      (others d S).biUnion (network S).adj := by
  intro v mv
  obtain ⟨u,m,r⟩ := low_step s mv
  obtain ⟨t,p⟩ := (mem_filter.mp mv).2
  have n : v ∉ major d := by simp [major,p]
  by_cases b : u ∈ major d
  · exact mem_union_left _ (mem_union_right _ (paid s t m n b))
  have a : v ∈ (network S).adj u := ((network S).symm _ _).mp m
  rcases Nat.eq_zero_or_pos (d.surplus S u) with z|z
  · have l : 1 ≤ (incident S u).card := by
      rw [← row_count (d.simple.mono s.1)]
      exact one_le_card.mpr ⟨v,a⟩
    rw [Stars.Task.balance s,z,Nat.add_zero] at l
    have w : u ∈ low d S := by
      have f : ¬2 ≤ d.r u := fun h => b (mem_filter.mpr ⟨mem_univ _,h⟩)
      exact mem_filter.mpr ⟨mem_univ _,z,by omega⟩
    have fs : {v,u} ∈ paired d S :=
      mem_filter.mpr ⟨(network_iff.mp m).2,insert_subset mv (singleton_subset_iff.mpr w)⟩
    exact mem_union_left _ (mem_union_left _ (into fs (mem_insert_self _ _)))
  exact mem_union_right _ (mem_biUnion.mpr
    ⟨u,mem_filter.mpr ⟨mem_sdiff.mpr ⟨mem_univ _,b⟩,z⟩,a⟩)

theorem charge_others (s : d.serve S) :
    ((others d S).biUnion (network S).adj).card + 2*charged d S (major d) ≤ 2*d.slack S := by
  have a : ((others d S).biUnion (network S).adj).card ≤
      ∑ v ∈ others d S, 2*d.surplus S v := by
    refine card_biUnion_le.trans (sum_le_sum fun v m => ?_)
    rw [row_count (d.simple.mono s.1),Stars.Task.balance s]
    obtain ⟨u,p⟩ := mem_filter.mp m
    have f : ¬ 2 ≤ d.r v := fun h => (mem_sdiff.mp u).2 (mem_filter.mpr ⟨mem_univ _,h⟩)
    omega
  have b : (∑ v ∈ others d S, d.surplus S v) ≤ ∑ v ∈ univ \ major d, d.surplus S v :=
    sum_le_sum_of_subset (filter_subset _ _)
  have c := sum_sdiff (f:=d.surplus S) (subset_univ (major d))
  rw [← mul_sum] at a
  unfold charged Stars.Task.slack
  omega

theorem by_degree (s : d.serve S) (g : Gain d S B (major d)) :
    5*B + 3*(low d S).card ≤ 10*S.card + d.slack S + 6*(paired d S).card := by
  have a := (card_le_card (apart_low s)).trans
    ((card_union_le _ _).trans (Nat.add_le_add_right (card_union_le _ _) _))
  have b := charge_others s
  have c : (vertices (paired d S)).card ≤ (paired d S).card*2 :=
    card_biUnion_le_card_mul _ _ _ (fun e m => (d.simple e (s.1 (mem_filter.mp m).1)).le)
  unfold Gain at g
  rw [hits_card] at g
  omega

end
end EpsNets3D.Transversals.Choice
