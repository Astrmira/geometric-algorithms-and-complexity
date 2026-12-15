module

public import EpsNetsAnalysis.Transversals.Proof17.Radix

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

def part (s : ℝ) (f : ℝ → ℝ) (z : ℝ) := tailP s z (arm f z) (bend f z)
def tailAt (s : ℝ) (f : ℝ → ℝ) (z : ℝ) := exp (-s*z)/z^3 * part s f z

def target (z : ℝ) := crest startL z + startL/4 * profileAt startL f0 z +
  (tailAt startL f1 z - tailAt splitL f1 z) + tailAt splitL f2 z

theorem start_pos : 0 < startL := by norm_num [startL]
theorem start_le : startL ≤ splitL := by norm_num [startL,splitL]
theorem split_pos : 0 < splitL := start_pos.trans_le start_le

theorem parts_nn {a b : ℝ} (h : Window a b f) (p : 0 ≤ z) :
    0 ≤ arm f z ∧ 0 ≤ bend f z := by
  have e : 0 ≤ zeroth f z := intervalIntegral.integral_nonneg p fun x _ => h.2.1 x
  have y : 0 ≤ wedge f z := by
    rw [wedge_eq h.1]
    exact intervalIntegral.integral_nonneg p fun x t => mul_nonneg (sub_nonneg.mpr t.2) (h.2.1 x)
  unfold wedge at y
  unfold arm bend
  exact ⟨add_nonneg (mul_nonneg p (h.2.1 _)) (by positivity),by linarith [mul_nonneg p e]⟩

theorem tail_nn {a b : ℝ} (h : Window a b f) (p : 0 ≤ z) (m : 0 ≤ s) :
    0 ≤ tailAt s f z := by
  obtain ⟨e,r⟩ := parts_nn h p
  unfold tailAt part tailP
  positivity

theorem lead_nn (p : 0 ≤ z) : 0 ≤ lead z := by
  obtain ⟨a,b⟩ := parts_nn window0.1 p
  obtain ⟨c,d⟩ := parts_nn window1.1 p
  have u := start_pos
  unfold lead tailP
  positivity

theorem formula (p : 0 < z) :
    z^3 * target z * exp (splitL*z) = exp ((splitL-startL)*z)*lead z + rest z := by
  have e : exp ((splitL-startL)*z) = exp (splitL*z) * exp (-startL*z) := by
    rw [← exp_add];congr 1;ring
  rw [target,tailAt,tailAt,tailAt,crest,profileAt,e,neg_mul splitL,exp_neg]
  have r : rest z = part splitL f2 z - part splitL f1 z := by unfold rest part tailP;ring
  rw [r,lead]
  change _ = _ * (_ + part startL f1 z) + _
  field_simp
  ring

end
end EpsNets3D.Transversals.Records.Large
