module

public import EpsNetsAnalysis.Transversals.Proof17.BoundUse

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}

def zoom (q : ℝ) (f : ℝ → ℝ) (x : ℝ) := f (x/q)

theorem zoom_zero (z : 0 < q) (f : ℝ → ℝ) (x : ℝ) :
    zeroth (zoom q f) x = q*zeroth f (x/q) := by
  simp only [zeroth,zoom,intervalIntegral.integral_comp_div f z.ne',smul_eq_mul,zero_div]

theorem zoom_one (z : 0 < q) (f : ℝ → ℝ) (x : ℝ) :
    first (zoom q f) x = q^2*first f (x/q) := by
  have t : (fun x => x * zoom q f x) = fun x => q * zoom q (fun y => y*f y) x := by
    ext y
    unfold zoom
    field_simp
  rw [first,t,zeroth_scale,zoom_zero z,first,sq,mul_assoc]

theorem zoom_wedge (z : 0 < q) (f : ℝ → ℝ) :
    wedge (zoom q f) q = q^2*wedge f 1 := by
  rw [wedge,zoom_zero z,zoom_one z,div_self z.ne',wedge];ring

theorem zoom_profile (z : 0 < q) (l : ℝ) (f : ℝ → ℝ) :
    profileAt (l/q) (zoom q f) = zoom q (profileAt l f) := by
  ext x
  unfold profileAt arm bend
  rw [zoom_zero z,zoom_one z]
  unfold zoom
  rw [show -(l/q)*x = -l*(x/q) by ring]
  field_simp

theorem contained (c : Continuous f) (z : ∀ x, 1 ≤ x → f x = 0) (u : 1 ≤ x) :
    zeroth f x = zeroth f 1 := by
  unfold zeroth
  rw [← intervalIntegral.integral_add_adjacent_intervals (c.intervalIntegrable 0 1)
    (c.intervalIntegrable 1 x)]
  have a : ∫ y in (1:ℝ)..x, f y = 0 := by
    rw [← intervalIntegral.integral_zero (a:=1) (b:=x) (μ:=volume)]
    apply intervalIntegral.integral_congr
    rw [Set.uIcc_of_le u]
    exact fun y h => z _ h.1
  rw [a,add_zero]

theorem zoom_haze (z : 0 < q) (u : q ≤ 1) (l : ℝ) (c : Continuous f)
    (t : ∀ y, 1 ≤ y → f y = 0) :
    zeroth (fun x => haze (l/q) x * zoom q f x) 1 =
    q^2 * (q * zeroth (fun x => haze l x * f x) 1) := by
  have r : (fun x => haze (l/q) x * zoom q f x) =
      fun x => q^2 * zoom q (fun y => haze l y * f y) x := by
    ext x
    unfold zoom haze
    rw [show -(l/q)*x = -l*(x/q) by ring]
    simp only [div_pow,div_div_eq_mul_div]
    ring
  rw [r,zeroth_scale,zoom_zero z]
  have a : Continuous (fun x => haze l x * f x) := by unfold haze;fun_prop
  rw [contained a (fun y h => by rw [t y h,mul_zero]) ((one_le_div z).mpr u)]

def mean (μ : Measure ℝ) (q : ℝ) (f : ℝ → ℝ) : ℝ := (1/(12*q^2))*twins μ (zoom q f)

def crest (l z : ℝ) := l^3/4*(1+l*z)*exp (-l*z)

theorem zoom_fund (μ : Measure ℝ) (z : 0 < q) (l : ℝ) :
    twins μ (fun x => q*fund (l/q) x) = mean μ q (crest l) := by
  rw [mean,← twins_scale]
  congr 1
  ext x
  unfold fund zoom crest
  rw [show -(l/q)*x = -l*(x/q) by ring]
  field_simp
  ring

end
end EpsNets3D.Transversals.Records.Large
