module

public import EpsNetsAnalysis.Transversals.Proof17.Between

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

theorem far {a b M : ℝ} (w : Window a b f) (h : b ≤ 1)
    (u : zeroth f 1 ≤ M) (v : 2 ≤ z) :
    arm f z ≤ 2*M ∧ bend f z ≤ 2*z*M := by
  have y : 0 ≤ z := by linarith
  have c := contained w.1 (fun x k => w.2.2.2.1 x (h.trans k)) (show 1 ≤ z by linarith)
  have m : 0 ≤ first f z := intervalIntegral.integral_nonneg y fun x k => mul_nonneg k.1 (w.2.1 _)
  rw [arm,bend,w.2.2.2.1 z (by linarith),c]
  exact ⟨by linarith,by linarith [mul_le_mul_of_nonneg_left u y]⟩

theorem large_part {M : ℝ} (h : arm f z ≤ 2*M) (k : bend f z ≤ 2*z*M)
    (y : 2 ≤ z) (p : 0 ≤ l) (n : 0 ≤ M) :
    part l f z ≤ z^3 * (tailP l 2 (2*M) (4*M)/8) := by
  have v : 0 < z := by linarith
  have a := mul_le_mul_of_nonneg_left h (show 0 ≤ l*z^2+z by positivity)
  have b := mul_le_mul_of_nonneg_left k (show 0 ≤ (l*z)^2+2*l*z+2 by positivity)
  refine (add_le_add a b).trans ?_
  obtain ⟨t,u,rfl⟩ := le_iff_exists_nonneg_add.mp y
  unfold tailP
  rw [← sub_nonneg]
  ring_nf
  positivity

theorem far_charge (v : 2 ≤ z) :
    crest startL z + startL/4 * profileAt startL f0 z ≤
      exp (-startL*z) * (z/2) * 1940 := by
  obtain ⟨a,b⟩ := far window0.1 (by norm_num) window0.2 v
  rw [crest,profileAt,startL]
  have e := exp_pos (-(32/5)*z)
  linarith only [mul_le_mul_of_nonneg_left a e.le,mul_le_mul_of_nonneg_left b e.le,e,
    mul_le_mul_of_nonneg_left v e.le]

theorem far_tail {M K : ℝ} (v : 2 ≤ z) (p : 0 ≤ l) (n : 0 ≤ M) (a : arm f z ≤ 2*M)
    (b : bend f z ≤ 2*z*M) (e : tailP l 2 (2*M) (4*M)/8 ≤ K) (r : 0 ≤ K) :
    tailAt l f z ≤ exp (-l*z) * (z/2) * K := by
  have w : 0 < z := by linarith
  have t := (large_part a b v p n).trans (mul_le_mul_of_nonneg_left e (pow_pos w _).le)
  refine (mul_le_mul_of_nonneg_left t (show 0 ≤ exp (-l*z) / z^3 by positivity)).trans ?_
  rw [← mul_assoc,div_mul_cancel₀ _ (pow_pos w 3).ne']
  exact mul_le_mul_of_nonneg_right (le_mul_of_one_le_right (exp_pos _).le (by linarith)) r

end
end EpsNets3D.Transversals.Records.Large
