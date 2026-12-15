module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Watches
public import EpsNetsAnalysis.Transversals.DigitalLaw.Series
public import EpsNetsAnalysis.Transversals.Addresses.Fixed

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

variable {μ : Measure Bits} {ν : Measure (ℕ → Bits)}
  [IsProbabilityMeasure μ] [IsProbabilityMeasure ν]

def miss (N z : ℕ) : Set (ℕ → Bits) :=
  if h : 512 ≤ z ∧ required z ≤ N then wrong (level z h.1) N else ∅

theorem miss_le (u : Fair μ) (d : Cylinders μ ν) (N z : ℕ) :
    ν (miss N z) ≤ ENNReal.ofReal (envelope z N) := by
  unfold miss
  split
  next h =>
    rw [←ENNReal.ofReal_toReal (measure_ne_top ν _)]
    apply ENNReal.ofReal_le_ofReal
    have v := wrong_prob u d (level z h.1) N
    rw [level_eq] at v
    exact v.trans (allowance h.2)
  simp

theorem cover_bad (N : ℕ) : {x : ℕ → Bits | ¬Good (takeN N x)} ⊆ ⋃ z, miss N z := by
  intro x v
  change ¬Good (takeN N x) at v
  unfold Good at v
  push Not at v
  obtain ⟨z,h,w,e⟩ := v
  refine Set.mem_iUnion.mpr ⟨z,?_⟩
  rw [miss,dite_eq_left (show 512 ≤ z ∧ required z ≤ N from ⟨h,w⟩)]
  exact e

theorem total (u : Fair μ) (d : Cylinders μ ν) :
    ∑' N, ν {x | ¬Good (takeN N x)} ≠ ∞ := by
  apply ne_of_lt
  refine lt_of_le_of_lt ?_ (lt_top_iff_ne_top.mpr env_total)
  apply tsum_le_tsum
  intro N
  exact (measure_mono (cover_bad N)).trans
    ((measure_iUnion_le _).trans (tsum_le_tsum (fun z => miss_le u d N z)))

theorem eventual (u : Fair μ) (d : Cylinders μ ν) :
    ∀ᵐ x ∂ν, ∀ᶠ N in atTop, AllThresholds (takeN N (toSamples x)) := by
  filter_upwards [ae_eventually_notMem (total u d)] with x a
  filter_upwards [a] with N h
  exact (not_not.mp (show ¬¬Good (takeN N x) from h)).all

theorem pushed (u : Fair μ) (d : Cylinders μ ν) :
    ∀ᵐ x ∂ν.map toSamples, ∀ᶠ N in atTop, AllThresholds (takeN N x) :=
  samples_embedding.ae_map_iff.mpr (eventual u d)

end
end EpsNets3D.Transversals.DigitalLaw
