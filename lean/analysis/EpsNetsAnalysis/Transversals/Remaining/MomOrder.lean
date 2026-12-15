module

public import EpsNetsAnalysis.Transversals.Remaining.MomPoly

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}
open MeasureTheory
variable {μ : Measure ℝ} {v : Cloud I} {b : Frame v} {q : ℝ} {t : ℕ} {f g : ℝ → ℝ}

theorem useful_nn (R : I → J → Prop) (p : Law I) (t : ℕ) : 0 ≤ usefulMass R p t := by
  rw [usefulMass,← sample_product,← Law.avg_const (draws p t) 0]
  apply Law.avg_le
  intro S
  rw [← fresh_avg,← Law.avg_const p 0]
  exact p.avg_le fun i => by unfold fresh;split <;> norm_num

theorem wedge_le (c : Continuous f) (d : Continuous g)
    (m : ∀ x ∈ Set.Icc (0:ℝ) 1, f x ≤ g x) (a : q ∈ Set.Icc (0:ℝ) 1) :
    wedge f q ≤ wedge g q := by
  rw [wedge_eq c,wedge_eq d]
  exact intervalIntegral.integral_mono_on a.1
    ((show Continuous fun x => (q-x)*f x by fun_prop).intervalIntegrable _ _)
    ((show Continuous fun x => (q-x)*g x by fun_prop).intervalIntegrable _ _)
    (fun x e => mul_le_mul_of_nonneg_left (m x ⟨e.1,e.2.trans a.2⟩) (sub_nonneg.mpr e.2))

theorem beta_le (ht : 1 ≤ t) (c : Continuous f) (d : Continuous g)
    (m : ∀ x ∈ Set.Icc (0:ℝ) 1, f x ≤ g x) (x : ℝ) (a : x ∈ Set.Icc (0:ℝ) 1) :
    beta t f x ≤ beta t g x := by
  have p : Continuous (fun y => g y-f y) := d.sub c
  have b := beta_nn ht p (fun y r => sub_nonneg.mpr (m y r)) a
  have e := beta_add t p c x
  simp only [sub_add_cancel] at e
  exact e.symm ▸ le_add_of_nonneg_left b

variable [IsProbabilityMeasure μ]

theorem Supported.beta_le (r : Supported μ) (ht : 1 ≤ t) (c : Continuous f) (d : Continuous g)
    (m : ∀ x ∈ Set.Icc (0:ℝ) 1, f x ≤ g x) :
    avg μ (beta t f) ≤ avg μ (beta t g) := by
  apply integral_mono_ae (r.finite (beta_ct _ c)) (r.finite (beta_ct _ d))
  filter_upwards [r] with x h
  exact Records.beta_le ht c d m x ⟨h.1,h.2.trans (by norm_num)⟩

theorem Supported.offset (r : Supported μ) (c : Continuous f) (t : ℕ) (a : ℝ) :
    avg μ (beta t (fun x => f x + a)) =
    avg μ (beta t f) + a * avg μ (beta t (fun _ => 1)) := by
  have e : beta t (fun x => f x + a) =
      fun x => beta t f x + a * beta t (fun _ => 1) x := by
    ext x
    rw [← beta_scale]
    simp only [mul_one]
    exact beta_add _ c continuous_const _
  rw [e,r.add (g:=fun x => a * beta t (fun _ => 1) x) (beta_ct t c) (continuous_const.mul (beta_ct _ continuous_const)),avg_scale]

end
end EpsNets3D.Transversals.Records
