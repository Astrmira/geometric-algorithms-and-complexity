module

public import EpsNetsAnalysis.Transversals.Proof17.Intervals

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}

theorem retained (S : Finset A) (r) :
    (∑ D ∈ S.powerset, pay S r D * ((S \ D).card:ℝ)) = S.card * acc 4 r Y := by
  have p (D : Finset A) : ((S \ D).card:ℝ) = ∑ x ∈ S, flag (x ∉ D) := by
    rw [flag_sum]
    congr 2
    ext;simp
  simp_rw [p,mul_sum]
  rw [sum_comm]
  have e (x) (m : x ∈ S) : (∑ D ∈ S.powerset, pay S r D * flag (x ∉ D)) = acc 4 r Y := by
    have u := interval_sum r (empty_subset (S.erase x)) (erase_subset x S)
    rw [card_empty,pow_zero,one_mul,show S.card-(S.erase x).card = 1 by
      have := card_erase_add_one m;omega,pow_one] at u
    refine Eq.trans (sum_congr rfl fun D l => ?_) u
    have t := mem_powerset.mp l
    have b : D ⊆ S.erase x ↔ x ∉ D :=
      ⟨fun f z => notMem_erase _ _ (f z),fun f i k =>
        mem_erase.mpr ⟨fun q => f (q ▸ k),t k⟩⟩
    simp [b]
  rw [sum_eq_card_nsmul e,nsmul_eq_mul]

theorem cost (n : 2*r+4 ≤ S.card) :
    (∑ D ∈ S.powerset, pay S r D * (2*((S \ D).card:ℝ)-4)) =
      ∑ j ∈ range (r+1), (cap S.card j:ℝ) := by
  have u : ∑ D ∈ S.powerset, pay S r D = acc 4 r 1 := by
    rw [← full S,map_sum];rfl
  simp_rw [mul_sub,mul_left_comm (pay S r _) (2:ℝ)]
  rw [sum_sub_distrib,← mul_sum,retained,← sum_mul,u,← cap_identity n,map_sub,map_smul,map_smul,
    smul_eq_mul,smul_eq_mul]
  ring

theorem filtered (S : Finset A) (r : ℕ) (f : Finset A → ℝ) (g : Finset A → ℝ)
    (n : 2*r+4 ≤ S.card) (h : ∀ V ⊆ S, 3 ≤ V.card → f V + 2*g V = 2*(V.card:ℝ)-4) :
    (∑ D ∈ S.powerset, pay S r D * f (S \ D)) + 2*(∑ D ∈ S.powerset, pay S r D * g (S \ D)) =
      ∑ j ∈ range (r+1), (cap S.card j:ℝ) := by
  rw [mul_sum,← sum_add_distrib,← cost n]
  refine sum_congr rfl fun D m => ?_
  by_cases t : 3 ≤ (S \ D).card
  · rw [mul_left_comm (2:ℝ) (pay S r D),← mul_add,h _ sdiff_subset t]
  rw [pay_zero n (mem_powerset.mp m) (by omega)]
  ring

end
end EpsNets3D.Transversals.Records.Prefix
