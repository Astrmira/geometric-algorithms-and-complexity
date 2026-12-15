module

public import EpsNetsAnalysis.Transversals.TimeGrid.Level

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


variable {U V : I → ℕ → ℕ → ℝ}

theorem accumulate (u : ∀ x ∈ X,Increment (U x) K M)
    (v : ∀ x ∈ X,Increment (V x) K M) (p : 0 < n)
    (b : 0 < T) (d : 0 ≤ δ)
    (large : ∀ m B : ℕ,T ≤ B → m*(n*B)=D → W < waste X U V m n B δ*((B:ℝ)*δ^2))
    (k m : ℕ) (e : m*(n^k*T)=D) :
    level X U V M m (n^k*T)+k*W ≤ level X U V M (m*n^k) T := by
  induction k generalizing m with
  | zero => simp
  | succ k ih =>
    have r : T ≤ n^k*T := Nat.le_mul_of_pos_left _ (by positivity)
    rw [pow_succ',mul_assoc _ (n^k) T] at e
    have x := large m (n^k*T) r e
    have y := level_step u v p (b.trans_le r) d m
    have z := ih (m*n) (by rwa [mul_assoc])
    rw [pow_succ',mul_assoc _ (n^k) T,←mul_assoc m n]
    push_cast
    linarith only [x,y,z]

theorem accumulate_strict (u : ∀ x ∈ X,Increment (U x) K M)
    (v : ∀ x ∈ X,Increment (V x) K M) (p : 0 < n)
    (b : 0 < T) (d : 0 ≤ δ)
    (large : ∀ m B : ℕ,T ≤ B → m*(n*B)=D → W < waste X U V m n B δ*((B:ℝ)*δ^2))
    (j : 0 < k) (m : ℕ) (e : m*(n^k*T)=D) :
    (k:ℝ)*W < level X U V M (m*n^k) T := by
  obtain ⟨k,rfl⟩ := Nat.exists_eq_succ_of_ne_zero j.ne'
  have r : T ≤ n^k*T := Nat.le_mul_of_pos_left _ (by positivity)
  rw [pow_succ',mul_assoc _ (n^k) T] at e
  have x := large m (n^k*T) r e
  have y := level_step u v p (b.trans_le r) d m
  have z := accumulate u v p b d large k (m*n) (by rwa [mul_assoc])
  rw [pow_succ',←mul_assoc m n]
  push_cast
  linarith only [x,y,z,level_nonneg X U V M m (n*(n^k*T))]

theorem choose_scale (u : ∀ x ∈ X,Increment (U x) K M)
    (v : ∀ x ∈ X,Increment (V x) K M) (p : 0 < n)
    (b : 0 < T) (d : 0 ≤ δ) (r : K ≤ T)
    (j : 0 < k) (e : m*(n^k*T)=D)
    (bill : 2*(M+1)^2*X.card*D ≤ (k:ℝ)*W) :
    ∃ (m B : ℕ),T ≤ B ∧ m*(n*B)=D ∧ waste X U V m n B δ*((B:ℝ)*δ^2) ≤ W := by
  by_contra! h
  have z := accumulate_strict u v p b d h j m e
  have t := level_ceiling u v b r (m*n^k)
  rw [Nat.mul_assoc m (n^k),e] at t
  exact z.not_ge (t.trans bill)

end
end EpsNets3D.Transversals.TimeGrid
