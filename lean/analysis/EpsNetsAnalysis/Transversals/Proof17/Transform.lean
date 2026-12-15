module

public import EpsNetsAnalysis.Transversals.Proof17.Cancel

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [Field K] {V : Multiset A → K}

theorem counts_sum {I : Type} [Fintype I] (f : I → A) :
    counts f = ∑ i, ({f i} : Multiset A) := by
  suffices l : ∀ S : Finset I, S.val.map f = ∑ i ∈ S, ({f i} : Multiset A) from l univ
  intro S
  induction S using Finset.induction_on with
  | empty => simp
  | @insert i S h ih => rw [insert_val_of_notMem h,Multiset.map_cons,ih,sum_insert h,Multiset.singleton_add]

variable [Fintype A] {θ : Fin d → A → K}

def weight (θ : Fin d → A → K) (f : Fin d → A) := ∏ i, θ i (f i)

def transform (θ : Fin d → A → K) (V : Multiset A → K) (M : Multiset A) :=
  ∑ f : Fin d → A, weight θ f * rootPart V (M+counts f) ^ 2

theorem split_row (θ : Fin d → A → K) (V : Multiset A → K) (M : Multiset A) (r : Fin d) :
    transform θ V M =
    ∑ f : {i // i ≠ r} → A, (∏ i, θ i.val (f i)) *
      ∑ a, θ r a * rootPart V (M+counts f+{a}) ^ 2 := by
  simp_rw [mul_sum]
  rw [sum_comm]
  let L (t : A × ({i // i ≠ r} → A)) := (∏ i, θ i.val (t.2 i)) *
      (θ r t.1 * rootPart V (M+counts t.2+{t.1}) ^ 2)
  refine (Fintype.sum_equiv (Equiv.piSplitAt r (fun _ => A)) _ L (fun f => ?_)).trans
    (Fintype.sum_prod_type L)
  unfold L weight
  rw [Equiv.piSplitAt_apply,Fintype.prod_eq_mul_prod_subtype_ne _ r,counts_sum,
    Fintype.sum_eq_add_sum_subtype_ne _ r,counts_sum]
  dsimp only
  rw [add_comm ({f r} : Multiset A),← add_assoc]
  ring

omit [Fintype A] in
theorem drop_size (r : Fin d) (f : {i // i ≠ r} → A) : (counts f).card + 1 = d := by
  simp [count_size]
  have := r.isLt
  omega

end
end EpsNets3D.Transversals.Records.Stair
