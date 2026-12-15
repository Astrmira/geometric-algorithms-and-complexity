module

public import EpsNetsAnalysis.Transversals.Proof17.Parseval

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A]  [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

def Fresh (θ : Fin d → A → K) (L : A → K) :=
  ∀ c : A → (Fin d → A) → K, (∑ a, ∑ f, (L a * weight θ f) * (c a f)^2) = 0 →
    ∀ a f, c a f = 0

variable {I : Type} [Fintype I] {D : I → Multiset A} {c : I → K} {L : A → K}

def extend (V : Multiset A → K) (L : A → K) (D : I → Multiset A) (c : I → K)
    (M : Multiset A) := ∑ i, c i * ∑ a, L a * V (D i + {a} + M)

omit [DecidableEq A] in
theorem square_test [CharP K 2] (M : Multiset A)
    (h : ∀ i, extend V L D c (D i + M) = 0) :
    ∑ i, c i ^ 2 * ∑ a, L a * V (D i + D i + {a} + M) = 0 := by
  let f (i j) := (c i*c j) * ∑ a, L a * V (D i+D j+{a}+M)
  have y : ∀ i j, f i j = f j i := by
    intro i j
    unfold f
    rw [mul_comm (c i),add_comm (D i)]
  have r : (∑ i, ∑ j, f i j) = 0 := by
    refine sum_eq_zero fun i _ => ?_
    refine Eq.trans (b:=c i * extend V L D c (D i + M)) ?_ (by rw [h,mul_zero])
    rw [extend,mul_sum]
    refine sum_congr rfl fun j _ => ?_
    unfold f
    rw [mul_assoc]
    congr 2
    exact sum_congr rfl fun a _ => by rw [show D i+D j+{a}+M = D j+{a}+(D i+M) by ac_rfl]
  rw [diagonal _ _ y] at r
  simpa only [f,sq] using r

omit [DecidableEq A] in
theorem square_expand [CharP K 2] (θ : Fin d → A → K)
    (V : Multiset A → K) (L : A → K) (D : I → Multiset A) (c : I → K) (M : Multiset A) :
    (∑ i, c i ^ 2 * ∑ a, L a * transform θ V (D i+D i+{a}+M)) =
    ∑ a, ∑ f, (L a * weight θ f) *
      (∑ i, c i * rootPart V (D i+D i+{a}+M+counts f)) ^ 2 := by
  simp_rw [transform,sqsum,mul_sum]
  rw [sum_comm]
  refine sum_congr rfl fun a _ => ?_
  rw [sum_comm]
  exact sum_congr rfl fun f _ => sum_congr rfl fun i _ => by ring

end
end EpsNets3D.Transversals.Records.Stair
