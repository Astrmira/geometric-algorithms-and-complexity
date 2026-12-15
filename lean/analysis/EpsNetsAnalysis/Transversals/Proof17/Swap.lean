module

public import Mathlib.MeasureTheory.Integral.Prod
public import EpsNetsAnalysis.Transversals.Proof17.MeanBound

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {a b r d : ℝ} {F : ℝ → ℝ → ℝ}

theorem avg_ct (h : Supported μ) (c : Continuous (Function.uncurry F)) :
    Continuous fun l => avg μ (F l) := by
  have e := continuous_parametric_integral_of_continuous (μ:=μ) c
    (isCompact_Icc (a:=(0:ℝ)) (b:=1/2))
  rw [Measure.restrict_eq_self_of_ae_mem h] at e
  exact e

theorem avg_swap (h : Supported μ) (c : Continuous (Function.uncurry F)) (v : a ≤ b) :
    (∫ l in a..b, avg μ (F l)) = avg μ (fun x => ∫ l in a..b, F l x) := by
  have u : Integrable (Function.uncurry F)
      ((volume.restrict (Set.Icc a b)).prod (μ.restrict (Set.Icc 0 (1/2)))) := by
    rw [Measure.prod_restrict]
    exact ContinuousOn.integrableOn_compact (isCompact_Icc.prod isCompact_Icc) c.continuousOn
  rw [Measure.restrict_eq_self_of_ae_mem h] at u
  simp only [avg,intervalIntegral.integral_of_le v,← integral_Icc_eq_integral_Ioc]
  exact integral_integral_swap u

def evalPair (F : ℝ → ℝ → ℝ) (q l x : ℝ) := F l (x/q) + F l ((1-x)/q)

theorem evalPair_ct (q : ℝ) (c : Continuous (Function.uncurry F)) :
    Continuous (Function.uncurry (evalPair F q)) :=
  (c.comp (show Continuous (fun v : ℝ × ℝ => (v.1,v.2/q)) by fun_prop)).add
    (c.comp (show Continuous (fun v : ℝ × ℝ => (v.1,(1-v.2)/q)) by fun_prop))

theorem mean_ct (h : Supported μ) (c : Continuous (Function.uncurry F)) (q : ℝ) :
    Continuous fun l => mean μ q (F l) :=
  (avg_ct h (evalPair_ct q c)).const_mul _

theorem mean_swap (h : Supported μ) (c : Continuous (Function.uncurry F)) (v : a ≤ b) (q : ℝ) :
    (∫ l in a..b, mean μ q (F l)) = mean μ q (fun x => ∫ l in a..b, F l x) := by
  have w (y : ℝ) : Continuous fun l => F l y :=
    c.comp (continuous_id.prodMk continuous_const)
  change (∫ l in a..b, 1/(12*q^2) * avg μ (evalPair F q l)) = _
  rw [intervalIntegral.integral_const_mul,avg_swap h (evalPair_ct q c) v,mean,twins]
  congr 2
  ext x
  exact intervalIntegral.integral_add ((w _).intervalIntegrable _ _) ((w _).intervalIntegrable _ _)

end
end EpsNets3D.Transversals.Records.Large
