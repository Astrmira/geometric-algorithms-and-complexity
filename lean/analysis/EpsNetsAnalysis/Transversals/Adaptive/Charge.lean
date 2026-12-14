module

public import EpsNetsAnalysis.Transversals.Adaptive.Scales

@[expose] public section

namespace EpsNets3D.Transversals.Adaptive
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β γ : Type} {i j n d p D L : ℕ} {q h w C B M x y u K : ℝ}
  {X : Finset I} {A : Finset ℕ} {Y : ℕ → Finset J} {S : J → Finset I}


def fee (x q w B : ℝ) (i : ℕ) :=
  (if (2:ℝ)^i*w ≤ x then (2:ℝ)^i*w else 0)+
  (if x < (2:ℝ)^i*w ∧ (2:ℝ)^i ≤ q*x then B*x else 0)

def surcharge (q w B : ℝ) := 2+B*(1+2*log (q*w))

theorem sum_fee (a : 1 ≤ q) (b : 1 ≤ w) (p : 0 ≤ x) (e : 0 ≤ B) (L : ℕ) :
    (∑ i ∈ range L,fee x q w B i) ≤ surcharge q w B*x := by
  unfold fee
  rw [sum_add_distrib,←sum_filter,←sum_filter,sum_const,nsmul_eq_mul,surcharge,add_mul]
  apply add_le_add
  · exact early (fun _ m => (mem_filter.mp m).2) (by linarith) p
  rw [mul_left_comm,←mul_assoc B]
  exact mul_le_mul_of_nonneg_right
    (mul_le_mul_of_nonneg_left (middle a b (fun _ m => (mem_filter.mp m).2)) e) p

theorem economical (a : 1 ≤ q) (b : 1 ≤ w) (e : 0 ≤ B) (t : 0 ≤ M)
    (f : ∀ i ∈ range L,(Y i).Nonempty → (2:ℝ)^i ≤ q*x)
    (p : 0 ≤ x) (cheap : ∀ i ∈ range L,Hits S (Y i) w)
    (main : ∀ i ∈ range L,Raffle.Linear S (Y i) (2^i) (B*x)) :
    Budget S Y L M (M*(surcharge q w B*x)) := by
  refine ⟨_,mul_le_mul_of_nonneg_left (sum_fee a b p e L) t,?_⟩
  intro i m
  unfold fee
  by_cases u : (2:ℝ)^i*w ≤ x
  · rw [ite_eq_left u,ite_eq_right (fun h => u.not_gt h.1),add_zero]
    exact (cheap _ m).linear (by positivity) le_rfl
  rw [ite_eq_right u,zero_add]
  rcases (Y i).eq_empty_or_nonempty with g|g
  · refine ⟨∅,?_,by simp [g]⟩
    rw [card_empty,Nat.cast_zero,mul_zero]
    split <;> positivity
  rw [ite_eq_left (And.intro (not_le.mp u) (f _ m g))]
  exact main i m

end
end EpsNets3D.Transversals.Adaptive
