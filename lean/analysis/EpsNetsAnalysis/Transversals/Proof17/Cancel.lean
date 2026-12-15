module

public import EpsNetsAnalysis.Transversals.Proof17.Halving

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [Field K] {V : Multiset A → K} [CharP K 2]

theorem sqsum (S : Finset A) (f : A → K) :
    (∑ x ∈ S, f x)^2 = ∑ x ∈ S, f x ^ 2 := by
  induction S using Finset.induction_on with
  | empty => simp
  | @insert a S n ih => rw [sum_insert n,sum_insert n,CharTwo.add_sq,ih]

/-- 特征二下，对称的双和只保留对角项。 -/
theorem diagonal (S : Finset A) (f : A → A → K) (h : ∀ i j, f i j = f j i) :
    ∑ i ∈ S, ∑ j ∈ S, f i j = ∑ i ∈ S, f i i := by
  induction S using Finset.induction_on with
  | empty => simp
  | @insert a S n ih =>
    simp_rw [sum_insert n]
    rw [sum_add_distrib,ih,show (∑ i ∈ S, f i a) = ∑ i ∈ S, f a i from
      sum_congr rfl (fun i _ => h i a)]
    rw [add_assoc,← add_assoc (∑ i ∈ S, f a i),CharTwo.add_self_eq_zero,zero_add]

variable [Fintype A]

theorem root_balance (x : A → K) (V : Multiset A → K) (R : Multiset A)
    (h : ∀ T : Multiset A, R = T+T → ∑ a, x a * V (T+{a}) = 0) :
    ∑ a, ∑ b, (x a * x b) * rootPart V (R+{a}+{b}) ^ 2 = 0 := by
  rw [diagonal univ (fun a b => (x a * x b) * rootPart V (R+{a}+{b})^2)
    (fun a b => by rw [mul_comm (x a) (x b),add_right_comm R])]
  by_cases e : ∃ T, R=T+T
  · obtain ⟨T,rfl⟩ := e
    have p (a : A) : T+T+{a}+{a} = T+{a}+(T+{a}) := by ac_rfl
    simp_rw [p,root_double,← sq,← mul_pow]
    rw [← sqsum,h T rfl];simp
  exact sum_eq_zero fun a _ => by rw [root_odd V e a];simp

end
end EpsNets3D.Transversals.Records.Stair
