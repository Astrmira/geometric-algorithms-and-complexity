module

public import EpsNetsAnalysis.Transversals.Proof17.Integrate

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}

def chance (S D : Finset A) : Poly := X^D.card * Y^(S \ D).card
def pay (S : Finset A) (r : ℕ) (D : Finset A) : ℝ := acc 4 r (chance S D)

theorem full (S : Finset A) : (∑ D ∈ S.powerset, chance S D) = 1 := by
  have t := prod_add (fun _ => (X:Poly)) (fun _ => Y) S
  simp only [prod_const] at t
  unfold chance
  exact t.symm.trans (by simp [Y])

theorem intervals (h : L ⊆ U) (b : U ⊆ S) :
    (∑ D ∈ S.powerset with L ⊆ D ∧ D ⊆ U, chance S D) = X^L.card * Y^(S.card-U.card) := by
  have sub (D) (m : D ∈ (U \ L).powerset) : D ⊆ U \ L := mem_powerset.mp m
  have dis (D) (m : D ∈ (U \ L).powerset) : Disjoint L D :=
    disjoint_of_subset_right (sub D m) disjoint_sdiff
  have inc (D) (m : D ∈ (U \ L).powerset) : L ∪ D ⊆ U :=
    union_subset h ((sub D m).trans sdiff_subset)
  refine Eq.trans (b:=(X^L.card*Y^(S.card-U.card))*∑ D ∈ (U \ L).powerset, chance (U \ L) D)
    ?_ (by rw [full,mul_one])
  rw [mul_sum]
  symm
  refine sum_bij (fun D _ => L ∪ D) ?_ ?_ ?_ ?_
  · exact fun D m => mem_filter.mpr
      ⟨mem_powerset.mpr ((inc D m).trans b),subset_union_left,inc D m⟩
  · intro D m E n e
    have q := congrArg (fun s => s \ L) e
    simpa only [union_sdiff_cancel_left (dis D m),union_sdiff_cancel_left (dis E n)] using q
  · intro D m
    obtain ⟨_,l,r⟩ := mem_filter.mp m
    exact ⟨D \ L,mem_powerset.mpr (sdiff_subset_sdiff r Subset.rfl),union_sdiff_of_subset l⟩
  intro D m
  have p := card_le_card (inc D m)
  have q := card_le_card b
  rw [card_union_of_disjoint (dis D m)] at p
  unfold chance
  rw [card_sdiff_of_subset (sub D m),card_sdiff_of_subset h,
    card_sdiff_of_subset ((inc D m).trans b),card_union_of_disjoint (dis D m),
    show S.card-(L.card+D.card) = S.card-U.card+(U.card-L.card-D.card) by omega,
    pow_add,pow_add]
  ring

theorem interval_sum (r : ℕ) (h : L ⊆ U) (b : U ⊆ S) :
    (∑ D ∈ S.powerset, pay S r D * flag (L ⊆ D ∧ D ⊆ U)) =
      acc 4 r (X^L.card * Y^(S.card-U.card)) := by
  rw [← intervals h b,map_sum,sum_filter]
  refine sum_congr rfl fun D _ => ?_
  by_cases n : L ⊆ D ∧ D ⊆ U <;> simp [flag,n,pay]

theorem pay_zero (n : 2*r+4 ≤ S.card) (u : D ⊆ S) (h : (S \ D).card < 3) :
    pay S r D = 0 := by
  rw [card_sdiff_of_subset u] at h
  exact later 4 (by omega : r < D.card) _

end
end EpsNets3D.Transversals.Records.Prefix
