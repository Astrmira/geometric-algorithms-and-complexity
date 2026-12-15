module

public import EpsNetsAnalysis.Transversals.Relay.Finite

@[expose] public section

namespace EpsNets3D.Transversals.Relay
noncomputable section
open scoped Classical
open Finset

theorem steps (d : ℕ → ℝ) (t : ℕ) :
    ∑ i ∈ range t, ((i:ℝ)+1)*(d i-d (i+1)) =
      (∑ i ∈ range t, d i) - t*d t := by
  induction t with
  | zero => simp
  | succ t ih =>
    rw [sum_range_succ,ih,sum_range_succ,Nat.cast_succ]
    ring

theorem cost {d : ℕ → ℝ} {t : ℕ} {L c A C : ℝ} (pos : ∀ i, 0 ≤ d i)
    (hd : ∀ i < t, c*A-C ≤ d i - d (i+1))
    (cap : ∑ i ∈ range (t+1), d i ≤ L) :
    (c*A-C)*t*(t+1) ≤ 2*L := by
  have h : ∑ i ∈ range t, ((i:ℝ)+1)*(c*A-C) ≤
        ∑ i ∈ range t, ((i:ℝ)+1)*(d i-d (i+1)) :=
    sum_le_sum fun i hi => mul_le_mul_of_nonneg_left (hd i (mem_range.mp hi)) (by positivity)
  have ar (k : ℕ) : 2*(∑ i ∈ range k, ((i:ℝ)+1)*(c*A-C)) =
      (c*A-C)*k*(k+1) := by
    induction k with
    | zero => simp
    | succ k ih =>
      rw [sum_range_succ,mul_add,ih,Nat.cast_succ]
      ring
  rw [steps] at h
  rw [sum_range_succ] at cap
  rw [← ar]
  linarith [mul_nonneg (Nat.cast_nonneg (α:=ℝ) t) (pos t),pos t]

/-- 每个被删标号收取的轻行次数有统一下界，每行只可收取有限次。 -/
theorem peel {I J : Type} (S : Finset I) (T : Finset J) (R : I → J → Prop)
    (D b : ℕ) (lo : ∀ i ∈ S, D ≤ (T.filter (R i)).card)
    (hi : ∀ j ∈ T, (S.filter fun i => R i j).card ≤ b) :
    S.card*D ≤ T.card*b := by
  calc
    _ = ∑ _i ∈ S, D := by simp
    _ ≤ ∑ i ∈ S, (T.filter (R i)).card := sum_le_sum lo
    _ = ∑ j ∈ T, (S.filter fun i => R i j).card := by
      simp only [card_filter]; exact sum_comm
    _ ≤ ∑ _j ∈ T, b := sum_le_sum hi
    _ = _ := by simp

end
end EpsNets3D.Transversals.Relay
