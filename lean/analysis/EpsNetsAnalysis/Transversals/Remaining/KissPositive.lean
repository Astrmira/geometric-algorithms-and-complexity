module

public import EpsNetsAnalysis.Transversals.Remaining.KissCircle

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

variable {ι : Type*}

def Positive (P : ℝ → ℝ → ℝ → ℝ) : Prop :=
  ∀ {I : Type} {S : Finset I} {x : I → Space 3}, (∀ i ∈ S, unit (x i)) →
    0 ≤ ∑ i ∈ S, ∑ j ∈ S, P (x i 2) (x j 2) (x i 0*x j 0+x i 1*x j 1)

theorem Positive.add {P Q} (p : Positive P) (q : Positive Q) :
    Positive (fun x y w => P x y w + Q x y w) := by
  intro _ _ _ h
  simp only [sum_add_distrib]
  exact add_nonneg (p h) (q h)

theorem Positive.mul {P} (p : Positive P) {a : ℝ} (q : 0 ≤ a) :
    Positive (fun x y w => a * P x y w) := by
  intro _ _ _ h
  simp only [← mul_sum]
  exact mul_nonneg q (p h)

def term (c : ℝ) (p : ℝ → ℝ) (n : ℕ) (x y w : ℝ) :=
  c * (p x * p y * wave w ((1-x^2)*(1-y^2)) n)

theorem energy (s : Finset ι) (x : ι → Space 3) (A : Space 3 → ℝ) :
    0 ≤ ∑ i ∈ s, ∑ j ∈ s, A (x i) * A (x j) := by
  simp only [← mul_sum,← sum_mul]
  exact mul_self_nonneg _

theorem positive {c : ℝ} (h : 0 ≤ c) (p : ℝ → ℝ) (n : ℕ) : Positive (term c p n) := by
  refine Positive.mul (P:=fun x y w => p x * p y * wave w ((1-x^2)*(1-y^2)) n) ?_ h
  intro ι s x hx
  obtain ⟨A,B,q⟩ := feature p n
  change 0 ≤ ∑ i ∈ s, ∑ j ∈ s, p (x i 2) * p (x j 2) * slice (x i) (x j) n
  have g : (∑ i ∈ s, ∑ j ∈ s, p (x i 2) * p (x j 2) * slice (x i) (x j) n) =
      ∑ i ∈ s, ∑ j ∈ s, (A (x i) * A (x j) + B (x i) * B (x j)) :=
    sum_congr rfl fun i hi => sum_congr rfl fun j hj => q _ _ (hx i hi) (hx j hj)
  rw [g]
  simp only [sum_add_distrib]
  exact add_nonneg (energy s x A) (energy s x B)

end
end EpsNets3D.Transversals.Kissing
