module

public import EpsNetsAnalysis.Transversals.Proof17.Swap

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {a b r d : ℝ} {F : ℝ → ℝ → ℝ}

theorem mean_add (h : Supported μ) (c : Continuous f) (d : Continuous g) (q : ℝ) :
    mean μ q (fun z => f z+g z) = mean μ q f + mean μ q g := by
  have e (u : ℝ → ℝ) (a : Continuous u) : Continuous (zoom q u) :=
    a.comp (continuous_id.div_const _)
  rw [mean,mean,mean,← mul_add,← twins_add h (e f c) (e g d)]
  rfl

theorem mean_scale (μ : Measure ℝ) (q a : ℝ) (f : ℝ → ℝ) :
    mean μ q (fun z => a*f z) = a*mean μ q f := by
  rw [mean,mean,mul_left_comm a,← twins_scale μ a];rfl

theorem mean_le (h : Supported μ) (c : Continuous f) (d : Continuous g) (p : 0 < q)
    (e : ∀ z, 0 ≤ z → f z ≤ g z) : mean μ q f ≤ mean μ q g :=
  mul_le_mul_of_nonneg_left (twins_le h (f:=zoom q f) (g:=zoom q g)
    (c.comp (continuous_id.div_const _)) (d.comp (continuous_id.div_const _))
    (fun _ y => e _ (div_nonneg y.1 p.le))) (by positivity)

def stream (f : ℝ → ℝ) (l : ℝ) := profileAt l f
def streamSum (a b : ℝ) (f : ℝ → ℝ) (z : ℝ) := ∫ l in a..b, stream f l z

theorem stream_ct (h : Continuous f) : Continuous (Function.uncurry (stream f)) := by
  have y := zeroth_ct h
  have v := first_ct h
  unfold Function.uncurry stream profileAt arm bend
  fun_prop

theorem total_ct (a b : ℝ) (h : Continuous f) : Continuous (streamSum a b f) := by
  have y : Continuous (Function.uncurry fun z l => stream f l z) := by
    have u := zeroth_ct h
    have v := first_ct h
    unfold Function.uncurry stream profileAt arm bend
    fun_prop
  exact intervalIntegral.continuous_parametric_intervalIntegral_of_continuous
    (μ:=volume) (a₀:=a) (s:=fun _ : ℝ => b) (f:=fun z l => stream f l z)
    y continuous_const

theorem part_deriv (x z : ℝ) (f : ℝ → ℝ) :
    HasDerivAt (fun l => part l f z)
    (z^2*arm f z+(2*x*z^2+2*z)*bend f z) x := by
  have v := hasDerivAt_id' x
  have a := ((v.mul_const (z^2)).add_const z).mul_const (arm f z)
  have b := ((((v.mul_const z).fun_pow 2).fun_add ((v.const_mul 2).mul_const z)).add_const 2).mul_const
    (bend f z)
  convert a.fun_add b using 1
  · rfl
  push_cast
  ring

end
end EpsNets3D.Transversals.Records.Large
