module

public import EpsNetsAnalysis.Transversals.Proof17.FlatLaw

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

theorem polynomial (h : Supported μ) (d : ∀ t, 3 ≤ t → vertices μ t = t)
    (P : Polynomial ℝ) :
    twins μ (fun x => P.eval (1-x)) = bench (fun x => P.eval (1-x)) := by
  induction P using Polynomial.induction_on' with
  | add f g a b =>
    have y : Continuous (fun x => f.eval (1-x)) := f.continuous.comp
      (continuous_const.sub continuous_id)
    have z : Continuous (fun x => g.eval (1-x)) := g.continuous.comp
      (continuous_const.sub continuous_id)
    simp only [Polynomial.eval_add]
    rw [twins_add h y z,bench_add y z,a,b]
  | monomial i c =>
    simp only [Polynomial.eval_monomial,twins_scale,bench_scale,convex_power h d]

theorem uniform (h : Supported μ) (d : ∀ t, 3 ≤ t → vertices μ t = t) : Uniform μ := by
  intro f c
  have r (ε : ℝ) (a : 0 < ε) : |twins μ f - bench f| ≤ 4*ε := by
    obtain ⟨P,b⟩ := exists_polynomial_near_of_continuousOn 0 1 (fun x => f (1-x))
      (c.comp (continuous_const.sub continuous_id)).continuousOn ε a
    let g := fun x => P.eval (1-x)
    have y : Continuous g := P.continuous.comp (continuous_const.sub continuous_id)
    have p (x) (t : x ∈ Set.Icc (0:ℝ) 1) : |g x - f x| < ε := by
      have s := b (1-x) ⟨by linarith [t.2],by linarith [t.1]⟩
      rwa [sub_sub_cancel] at s
    have i := twins_le h c (show Continuous (fun x => g x + ε) from y.add continuous_const)
      (fun x u => by linarith [abs_lt.mp (p x u)])
    have j := twins_le h y (show Continuous (fun x => f x + ε) from c.add continuous_const)
      (fun x u => by linarith [abs_lt.mp (p x u)])
    have k := bench_le c (show Continuous (fun x => g x + ε) from y.add continuous_const)
      (fun x u => by linarith [abs_lt.mp (p x u)])
    have l := bench_le y (show Continuous (fun x => f x + ε) from c.add continuous_const)
      (fun x u => by linarith [abs_lt.mp (p x u)])
    rw [twins_add h y continuous_const,twins_const] at i
    rw [twins_add h c continuous_const,twins_const] at j
    rw [bench_offset y] at k
    rw [bench_offset c] at l
    have w : twins μ g = bench g := polynomial h d P
    rw [abs_le];constructor <;> linarith
  by_contra b
  have p := abs_pos.mpr (sub_ne_zero.mpr b)
  linarith [r (|twins μ f-bench f|/5) (by positivity)]

omit [IsProbabilityMeasure μ] in
theorem integral_model (u : Uniform μ) (p : 0 < q) (c : Continuous f) :
    mean μ q f = ∫ z in (0:ℝ)..(1/q), (z-q*z^2)*f z := by
  rw [mean,u (zoom q f) (c.comp (continuous_id.div_const _)),bench]
  let g (z : ℝ) := (z-q*z^2)*f z
  have h : (fun x => scale3 x * zoom q f x) = fun x => 12*q * zoom q g x := by
    ext x
    unfold scale3 zoom g
    field_simp
  rw [h,zeroth_scale,zoom_zero p]
  change _ = zeroth g (1/q)
  field_simp

end
end EpsNets3D.Transversals.Records.Large
