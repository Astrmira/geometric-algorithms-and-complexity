module

public import EpsNetsAnalysis.Transversals.Remaining.ResidualCost

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

variable [Fintype T] {h : ℕ}
  (v : Fintype.card V = 48*h) (c : Fintype.card E = 72*h)
  (p : Fintype.card T = cellsPer g*h)

include v c p

theorem good_case (yes : Has G (18*h)) :
    minimum (matrix G D) (targetPer g*h) ≤ 2*(cellsPer g*h) := by
  obtain ⟨x,s,u⟩ := yes
  have w : targetPer g*h ≤ size (assign x (transit G x) (cells G D x)) := by
    rw [saturated G D x s,← amount_at g v c p]
    omega
  have b := upper_min (matrix G D) _ _ w
  rwa [no_excess,p] at b

theorem all_cases {k : ℕ} (b : Bounded G k) :
    2*(18*h) + 2*(cellsPer g*h) ≤ 2*k + minimum (matrix G D) (targetPer g*h) := by
  have w : targetPer g*h ≤ Fintype.card (Column V E T g) := by
    rw [number_sites g v c p]
    exact Nat.mul_le_mul_right h (target_bounds g).2.le
  obtain ⟨y,x,a⟩ := lower_min (matrix G D) _ w
  have s := total_score G D b y
  rw [a] at s
  have q := amount_at g v c p
  omega

theorem every_word :
    24*h ≤ minimum (matrix G D) (targetPer g*h) := by
  have w := all_cases G D v c p (cubic_half G (k:=24*h) (by omega))
  have b := b_floor g h
  omega

theorem bad_case (no : ∃ b, Bounded G b ∧ 95*b+6*h ≤ 95*(18*h)) :
    190*(cellsPer g*h)+12*h ≤ 95*minimum (matrix G D) (targetPer g*h) := by
  obtain ⟨k,u,q⟩ := no
  have w := all_cases G D v c p u
  omega

end
end EpsNets3D.Transversals.LongGap
