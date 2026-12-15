module

public import EpsNetsAnalysis.Transversals.Remaining.HullCopy
public import Mathlib.MeasureTheory.Measure.Prokhorov

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

open MeasureTheory Filter Topology

abbrev Half := Set.Icc (0:ℝ) (1/2)
abbrev rising := (Ultrafilter.of (atTop : Filter ℕ) : Filter ℕ)

theorem rising_le : rising ≤ atTop := Ultrafilter.of_le _

def empirical {A : Type} [Fintype A] (d : Law A) (x : A → Half) : ProbabilityMeasure Half :=
  ⟨∑ i, ENNReal.ofReal (d.mass i) • Measure.dirac (x i),⟨by
    rw [sum_apply]
    simp only [smul_apply,Measure.dirac_apply_of_mem (Set.mem_univ _),smul_eq_mul,mul_one]
    rw [← ENNReal.ofReal_sum_of_nonneg (fun i _ => d.nonneg i),d.total,ENNReal.ofReal_one]⟩⟩

theorem empirical_avg {A : Type} [Fintype A] (d : Law A) (x : A → Half) (f : ℝ → ℝ) :
    (∫ z, f z.val ∂(empirical d x : Measure Half)) = d.avg (fun i => f (x i).val) := by
  change (∫ z : Half, f z.val ∂(∑ i, ENNReal.ofReal (d.mass i) • Measure.dirac (x i))) = _
  rw [integral_finsetSum_measure (fun i _ =>
    (integrable_dirac (a:=x i) (f:=fun z : Half => f z.val) (by exact eNorm_lt_top)).smul_measure ENNReal.ofReal_ne_top)]
  simp only [integral_smul_measure,integral_dirac,smul_eq_mul,Law.avg,ENNReal.toReal_ofReal (d.nonneg _)]

theorem common_law (b : ℕ → ProbabilityMeasure Half) :
    ∃ μ : Measure ℝ, IsProbabilityMeasure μ ∧ Supported μ ∧
      ∀ f : ℝ → ℝ, Continuous f →
        Tendsto (fun n => ∫ x : Half, f x.val ∂(b n : Measure Half)) rising (𝓝 (avg μ f)) := by
  let u := (Ultrafilter.of (atTop : Filter ℕ)).map b
  let x := u.lim
  have h : Tendsto b rising (𝓝 x) := u.le_nhds_lim
  let v : Half → ℝ := Subtype.val
  have m : Measurable v := continuous_subtype_val.measurable
  let d : Measure Half := x
  let μ := d.map v
  have e : IsProbabilityMeasure μ := by
    constructor
    unfold μ
    rw [Measure.map_apply m MeasurableSet.univ]
    change (x : Measure Half) Set.univ = 1
    simp
  refine ⟨μ,e,?_,fun f g => ?_⟩
  · unfold Supported μ
    rw [ae_map_iff m.aemeasurable (by exact measurableSet_Icc)]
    exact Eventually.of_forall (fun i => i.property)
  · unfold avg μ
    rw [integral_map m.aemeasurable g.aestronglyMeasurable]
    let w : C(Half,ℝ) := ⟨f ∘ v, g.comp continuous_subtype_val⟩
    exact ((ProbabilityMeasure.continuous_integral_continuousMap w).tendsto x).comp h

end
end EpsNets3D.Transversals.Records
