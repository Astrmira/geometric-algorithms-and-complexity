module

public import EpsNetsAnalysis.Transversals.Proof19.RowFamily

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}
variable [Field F] [Fintype F] {H : J → Option F ↪ I}

/-- t 是矩阵阶数。d 控制任何整数覆盖最多可漏掉的点比例。 -/
def scale (d k : ℕ) := 16*k*(allowance k (densityFactor d k)^4+d)
def size (d k t : ℕ) := scale d k*t
def count (d k t : ℕ) := densityFactor d k * size d k t

theorem size_lower (_a : 0 < d) (v : 0 < t) : 2*d*k ≤ size d k t := by
  refine le_trans ?_ (Nat.le_mul_of_pos_right (scale d k) v)
  unfold scale
  nlinarith [Nat.zero_le (k*allowance k (densityFactor d k)^4)]

theorem size_expansion (d k : ℕ) (v : 0 < t) :
    k*(2*(4*(t+1)))*allowance k (densityFactor d k)^4 ≤ size d k t := by
  unfold size scale
  have h : 2*(4*(t+1)) ≤ 16*t := by omega
  have u := Nat.mul_le_mul_right (allowance k (densityFactor d k)^4) (Nat.mul_le_mul_left k h)
  nlinarith [Nat.zero_le (k*d*t)]

theorem size_pos (a : 0 < d) (b : 0 < k) (v : 0 < t) : 0 < size d k t :=
  lt_of_lt_of_le (by positivity) (size_lower a v)

theorem count_pos (a : 0 < d) (b : 0 < k) (v : 0 < t) : 0 < count d k t :=
  Nat.mul_pos (by unfold densityFactor;positivity) (size_pos a b v)

omit [Field F] [Fintype I] [Fintype J] in
theorem no_duplicates (p : 3 ≤ k) (z : k = Fintype.card F+1)
    (t : 0 < τ) (h : Expands H τ) : Function.Injective fun e => row (H e) := by
  intro a b s
  by_contra w
  have u : (scope H {a,b}).card = k := by
    simp only [scope,biUnion_insert,singleton_biUnion,show row (H a) = row (H b) from s,
      union_idempotent,arity,z]
  have c : ({a,b} : Finset J).card = 2 := by simp [w]
  have g := h {a,b} (by omega)
  rw [c,u,←z] at g
  omega

theorem expanding_family (a : 0 < d) (v : 0 < t) (z : k = Fintype.card F+1) :
    ∃ H : Fin (count d k t) → Option F ↪ Fin (size d k t),
      Expands H (4*(t+1)) ∧ Function.Injective (fun e => row (H e)) ∧
      d * size d k t < size d k t + d * opt (table H) := by
  have p : 3 ≤ k := by have := Fintype.one_lt_card (α:=F);omega
  have l := size_lower (k:=k) a v
  have b : k ≤ size d k t := (Nat.le_mul_of_pos_left _ (show 0 < 2*d by positivity)).trans l
  have w := size_expansion d k v
  obtain ⟨f,h,q⟩ := sparse_draw p a b l w
  choose H r using fun e => order_edge z (f e)
  have u := expands p (by unfold densityFactor;positivity) z w q r
  exact ⟨H,u,no_duplicates p z (by omega) u,large_opt h r⟩

end
end EpsNets3D.Transversals.Hard.Sample
