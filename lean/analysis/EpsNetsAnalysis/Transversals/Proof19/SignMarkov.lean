module

public import EpsNetsAnalysis.Transversals.Proof19.SignTail

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

theorem exceed [DecidableEq A] (s : Finset A) {x : ℝ} (a : 0 < x) (v : x ≤ 1) :
    Sample.chance (fun w => (L:ℤ) ≤ 10*total s w) ≤
      exp (s.card*x^2 - x*L/10) := by
  rw [exp_sub,le_div_iff₀ (exp_pos _)]
  refine le_trans ?_ (exponential s (x:=x) (by simpa [abs_of_pos a] using v))
  unfold Sample.chance avg
  rw [div_mul_eq_mul_div, sum_mul]
  apply div_le_div_of_nonneg_right _ (by positivity)
  apply sum_le_sum
  intro w _
  split
  next b =>
    have t : (L:ℝ) ≤ 10*total s w := by exact_mod_cast b
    rw [one_mul,exp_le_exp]
    nlinarith
  rw [zero_mul]
  exact (exp_pos _).le

theorem length_bound {j : ℕ} (a : 0 < k) (b : j ≤ k*L) (u : 400*k*h ≤ L) :
    (j:ℝ)*(1/(20*k:ℝ))^2 - 1/(20*k:ℝ)*L/10 ≤ -(h:ℝ) := by
  have p : (0:ℝ) < k := by positivity
  have r : (j:ℝ) ≤ k*(L:ℝ) := by exact_mod_cast b
  have t : 400*(k:ℝ)*(h:ℝ) ≤ L := by exact_mod_cast u
  field_simp
  nlinarith

end
end EpsNets3D.Transversals.Hard.Signs
