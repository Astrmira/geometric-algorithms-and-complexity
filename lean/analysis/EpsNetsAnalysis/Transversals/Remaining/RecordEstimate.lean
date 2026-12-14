module

public import EpsNetsAnalysis.Transversals.Remaining.RecordLaw

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open MeasureTheory

variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {U : ℕ → ℝ} {q : ℝ} {p : Plan}

theorem Plan.parts (h : p.legal = true) :
    p.geom ∧ (∀ t ∈ p.times, legalRow p.n p.u p.v (p.row t) = true) ∧
    (∀ a ∈ p.ramps, a.1 < p.n/2) ∧ (∀ a ∈ p.depths, 2*a.2.1+4 ≤ a.1) := by
  simpa only [legal,Bool.and_eq_true,List.all_eq_true,decide_eq_true_eq,and_assoc] using h

theorem Plan.q_pos (h : p.legal = true) : 0 < p.q := by
  obtain ⟨_,_,_,_,_,_,v,u,_⟩ := (Plan.parts h).1
  unfold q;positivity

theorem Plan.cost_nn (h : p.legal = true) (t : ℕ) : 0 ≤ p.cost t := by
  have b : 0 ≤ p.tail := by unfold tail;split <;> positivity
  unfold cost
  have := Plan.q_pos h
  split_ifs <;> positivity

omit [IsProbabilityMeasure μ] in
theorem Envelope.factor_le (h : Envelope μ q U) {t n j : ℕ}
    (t0 : 5 ≤ t) (a : 0 < j) (b : j < n) (d : 0 < denominator n j q) :
    U t ≤ avg μ (factor t n j q) := by
  unfold factor
  rw [avg_div,le_div_iff₀ d]
  exact h.tent _ _ _ t0 a b d

theorem Envelope.weighted_le (h : Envelope μ p.q U) (k : p.legal = true) {t : ℕ} (ht : t ∈ p.times) :
    U t ≤ avg μ (weighted t p.n p.q (p.row t)) := by
  obtain ⟨s,w,_⟩ := Plan.parts k
  obtain ⟨_,_,m,_,_,_,v,_⟩ := s
  have t0 : 5 ≤ t := by
    obtain ⟨i,_,e⟩ := List.mem_range'.mp ht
    omega
  specialize w t ht
  simp only [legalRow,Bool.and_eq_true,decide_eq_true_eq,List.all_eq_true] at w
  have r : 0 < (sumWt (p.row t):ℝ) := by exact_mod_cast w.1
  let f := fun i : ℕ × ℕ => fun x => i.2 * factor t p.n i.1 p.q x
  change U t ≤ avg μ (fun x => total (p.row t) (fun a => f a x) / sumWt (p.row t))
  rw [avg_div,h.support.total _ f (fun a =>
    continuous_const.mul (ct_factor t p.n a.1 p.q)),le_div_iff₀ r,mul_comm,← total_scaled]
  apply total_le
  intro a ha
  obtain ⟨⟨y,j,_⟩,d⟩ := w.2 a ha
  rw [isPos_iff,denominator_val _ _ _ _ v] at d
  unfold f
  rw [avg_scale]
  exact mul_le_mul_of_nonneg_left (h.factor_le t0 y j d) (by positivity)

end
end EpsNets3D.Transversals.Records
