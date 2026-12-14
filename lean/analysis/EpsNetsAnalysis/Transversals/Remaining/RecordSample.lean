module

public import EpsNetsAnalysis.Transversals.Remaining.RecordHits

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

def sample (p : Law I) : ℕ → (Finset I → ℝ) → ℝ
  | 0, f => f ∅
  | t+1, f => sample p t (fun S => p.avg (fun i => f (insert i S)))

theorem sample_const (p : Law I) (n : ℕ) (c : ℝ) : sample p n (fun _ => c) = c := by
  induction n with
  | zero => rfl
  | succ n ih => simp only [sample,Law.avg_const,ih]

theorem sample_le (p : Law I) (n : ℕ) {f g : Finset I → ℝ} (h : ∀ S, f S ≤ g S) :
    sample p n f ≤ sample p n g := by
  induction n generalizing f g with
  | zero => exact h _
  | succ n ih => exact ih (fun S => p.avg_le (fun i => h (insert i S)))

theorem sample_add (p : Law I) (n : ℕ) (f g : Finset I → ℝ) :
    sample p n (fun S => f S + g S) = sample p n f + sample p n g := by
  induction n generalizing f g with
  | zero => rfl
  | succ n ih => simp only [sample,Law.avg_add,ih]

theorem sample_scale (p : Law I) (n : ℕ) (f : Finset I → ℝ) (c : ℝ) :
    sample p n (fun S => c * f S) = c * sample p n f := by
  induction n generalizing f with
  | zero => rfl
  | succ n ih => simp only [sample,Law.avg_mul,ih]

def usefulMass (R : I → J → Prop) (p : Law I) (t : ℕ) := sample p t (mass R p.mass)
def paid (R : I → J → Prop) (p : Law I) (t : ℕ) := sample p t (fun S => (visited R S:ℝ))

theorem paid_step (R : I → J → Prop) (p : Law I) (t : ℕ) :
    paid R p (t+1) ≤ paid R p t + usefulMass R p t := by
  unfold paid usefulMass
  rw [← sample_add,sample]
  apply sample_le
  intro S
  exact (p.avg_le (visit_step R S)).trans_eq (by rw [Law.avg_add,Law.avg_const,fresh_avg])

theorem paid_tail (R : I → J → Prop) (p : Law I) {m T : ℕ} (h : m ≤ T) :
    paid R p T ≤ paid R p m + total (List.range' m (T-m)) (usefulMass R p) := by
  induction T,h using Nat.le_induction with
  | base => simp [total]
  | succ T h ih =>
    rw [show T+1-m = T-m+1 by omega,List.range'_concat,total_append,one_mul,
      show m+(T-m) = T by omega]
    have b : total [T] (usefulMass R p) = usefulMass R p T := by simp [total]
    rw [b,← add_assoc]
    exact (paid_step R p T).trans (add_le_add_left ih _)

end
end EpsNets3D.Transversals.Records
