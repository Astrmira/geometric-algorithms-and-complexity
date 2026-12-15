module

public import EpsNetsAnalysis.Transversals.Remaining.RampCount

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

variable {μ : Measure ℝ} [IsProbabilityMeasure μ]

theorem Supported.test_bound (s : Supported μ) (sh : ShallowLaw μ) (a : Antitone f)
    (z : ∀ x, 1/2 ≤ x → f x = 0) (c : Continuous f) :
    avg μ f ≤ bench f := by
  by_contra! h
  let δ := (avg μ f - bench f) / 5
  have p : 0 < δ := div_pos (sub_pos.mpr h) (by norm_num)
  obtain ⟨d,j,u⟩ := smooth_near c p
  have small : avg μ f - avg μ (twice d f) ≤ 2*δ := by
    rw [← s.sub c (twice_ct d f)]
    apply s.upper (c.sub (twice_ct d f))
    intro x l g
    have b := abs_lt.mp (u x ⟨l,by linarith⟩)
    have v := abs_lt.mp (u (1-x) ⟨by linarith,by linarith⟩)
    rw [z (1-x) (by linarith)] at v
    simp only [Pi.sub_apply,twice]
    linarith
  have far : bench (smooth d f) ≤ bench f + 2*δ := by
    rw [← bench_offset c]
    exact bench_le (smooth_ct d f) (c.add continuous_const) fun x r =>
      by linarith [abs_lt.mp (u x r)]
  have w := s.smooth_bound sh a z j
  unfold δ at small far
  linarith

theorem Supported.ramps (s : Supported μ) (sh : ShallowLaw μ) (n j : ℕ)
    (e : 2*(n/2) = n) (p : j < n/2) : 0 ≤ avg μ (ramp n j) := by
  have l := s.test_bound sh (mark_antitone n j) (fun _ => mark_zero e p) (mark_ct _ _)
  rw [bench_mark (show j < n by omega)] at l
  change 0 ≤ avg μ (fun z => (n:ℝ)*(areaCap ((j+1:ℕ)/(n:ℝ))-areaCap ((j:ℝ)/n)) - mark n j z)
  rw [s.sub (g:=mark n j) continuous_const (mark_ct n j),avg_const]
  exact sub_nonneg.mpr l

end
end EpsNets3D.Transversals.Records
