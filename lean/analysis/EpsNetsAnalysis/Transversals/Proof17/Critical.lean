module

public import EpsNetsAnalysis.Transversals.Proof17.Diamond

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem Whole.nine (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 9) : Has v univ 3 := by
  by_contra t
  obtain ⟨x,h⟩ : ∃ x, (nb v x).card ≤ 4 := by
    by_contra! b
    have r := card_nsmul_le_sum univ (fun i => (nb v i).card) 5 (fun i _ => b i)
    rw [card_univ,smul_eq_mul] at r
    have := degree_sum g (by omega) e
    omega
  have u := lacks t (mem_univ x) (subset_univ _) (Subset.rfl : far v x ⊆ _)
  have a := s.clique g e (by omega) (all_edges u)
  have := far_size v x
  omega

theorem critical (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 4*k+1) (hi : k ≤ 3) (p : Prev v k) :
    Has v univ (k+1) := by
  by_cases z : k = 0
  · subst k
    exact first v (card_pos.mp (by rw [card_univ,n];decide))
  have m : 4 ≤ Fintype.card A := by omega
  by_contra t
  have r := minimum t p (by omega) n
  have s := separated g m p n hi t
  interval_cases k
  · contradiction
  · have b := card_nsmul_le_sum univ (fun i => (nb v i).card) 4 (fun i _ => r i)
    rw [card_univ,smul_eq_mul] at b
    have := degree_sum g m e
    omega
  · exact t (s.nine g e n)
  by_cases h : ∃ x, (nb v x).card = 4
  · obtain ⟨x,b⟩ := h
    exact t (s.four g e n b)
  exact t (s.five g e n (fun i => lt_of_le_of_ne (r i) (fun q => h ⟨i,q.symm⟩)))

end
end EpsNets3D.Transversals.Records.Small
