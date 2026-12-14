module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Events
public import EpsNetsAnalysis.Transversals.DigitalLaw.Cylinders

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

open Lines.Lattice
variable {μ : Measure Bits} {ν : Measure (ℕ → Bits)}
  [IsProbabilityMeasure μ] [IsProbabilityMeasure ν]

def takeN {A : Type} (N : ℕ) (x : ℕ → A) : Fin N → A := fun i => x i.val

def wrong (L : Resolution) (N : ℕ) := {x : ℕ → Bits | ¬ L.Mass (takeN N x)}
def watches (L : Resolution) := univ.filter fun i : L.Group × L.Line => L.large i.2

theorem watches_bound (L : Resolution) : (watches L).card ≤ 2^(3*L.z) := by
  apply (card_le_univ _).trans
  rw [Fintype.card_prod,L.card_group]
  change 2^_ * Fintype.card (Axis _) ≤ _
  unfold Axis half
  rw [Fintype.card_prod,Fintype.card_fin,Fintype.card_fin,←pow_add,←pow_add]
  apply Nat.pow_le_pow_right (by decide)
  unfold Resolution.z
  omega

theorem wrong_in (L : Resolution) (N : ℕ) :
    wrong L N ⊆ ⋃ i ∈ watches L, lowCount (lineEvent L i.1 i.2) N L.z := by
  intro x w
  change ¬∀ _ _, _ → _ at w
  push Not at w
  obtain ⟨g,j,u,v⟩ := w
  exact Set.mem_iUnion₂.mpr ⟨(g,j),mem_filter.mpr ⟨mem_univ _,u⟩,v⟩

theorem wrong_prob (u : Fair μ) (d : Cylinders μ ν) (L : Resolution) (N : ℕ) :
    ν.real (wrong L N) ≤ (2:ℝ)^(3*L.z) * exp (-loss N L.z) := by
  refine (measureReal_mono (wrong_in L N) (measure_ne_top _ _)).trans
    ((measureReal_biUnion_finset_le _ _).trans ?_)
  calc
    _ ≤ ∑ _ ∈ watches L, exp (-loss N L.z) := by
      apply sum_le_sum
      intro i h
      exact d.estimate (line_measurable _ _ _) (heavy u i.1 i.2 (mem_filter.mp h).2) N
    _ = (watches L).card * exp (-loss N L.z) := by rw [sum_const,nsmul_eq_mul]
    _ ≤ _ := mul_le_mul_of_nonneg_right (by exact_mod_cast watches_bound L) (exp_pos _).le

end
end EpsNets3D.Transversals.DigitalLaw
