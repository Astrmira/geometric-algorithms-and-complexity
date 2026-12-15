module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Distinct
public import EpsNetsAnalysis.Transversals.DigitalLaw.Coins
public import Mathlib.Probability.ProductMeasure

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

variable {A : Type} [MeasurableSpace A]

def iid (μ : Measure A) [IsProbabilityMeasure μ] : Measure (ℕ → A) :=
  Measure.infinitePi (fun _ : ℕ => μ)

instance iid_prob (μ : Measure A) [IsProbabilityMeasure μ] : IsProbabilityMeasure (iid μ) := by
  unfold iid
  infer_instance

theorem independent (μ : Measure A) [IsProbabilityMeasure μ] : Cylinders μ (iid μ) := by
  exact prefix_law μ _ (fun n g h => Measure.infinitePi_pi _ h)

theorem fair_sample : Fair (iid coin) := fair_bits (independent _)

def law := (iid coin).map point

instance law_prob : IsProbabilityMeasure law := by
  constructor
  rw [law,point_embedding.map_apply,Set.preimage_univ,measure_univ]

theorem law_iid : (iid (iid coin)).map toSamples = iid law := by
  exact Measure.infinitePi_map_pi (fun _ : ℕ => iid coin) (f:=fun _ => point)
    (fun _ => point_measurable)

/-- 先选定概率律，然后几乎必然对所有充分大的前缀及全部实阈值同时成立。 -/
theorem fixed_law :
    IsProbabilityMeasure law ∧ NoAtoms law ∧
      ∀ᵐ x ∂iid law, Function.Injective x ∧ (∀ i, ‖x i‖ ≤ 1/16) ∧
        ∀ᶠ N in atTop, AllThresholds (takeN N x) := by
  refine ⟨law_prob,fair_sample.atomless_map,?_⟩
  rw [←law_iid,samples_embedding.ae_map_iff]
  filter_upwards [distinct fair_sample (independent _),eventual fair_sample (independent _)]
    with x a b
  exact ⟨a,fun _ => norm_point _,b⟩

end
end EpsNets3D.Transversals.DigitalLaw
