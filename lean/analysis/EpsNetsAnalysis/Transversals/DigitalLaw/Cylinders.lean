module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Moment

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

variable {A : Type} [MeasurableSpace A]
  {μ : Measure A} {ν : Measure (ℕ → A)} [IsProbabilityMeasure μ] [IsProbabilityMeasure ν]

def Cylinders (μ : Measure A) (ν : Measure (ℕ → A)) :=
  ∀ (n : ℕ) (f : Fin n → Set A), (∀ i, MeasurableSet (f i)) →
    ν.real {x | ∀ i, x i.val ∈ f i} = ∏ i, μ.real (f i)

def chooseSide (s : Set A) (b : Bool) := if b then s else sᶜ

def patterns (s : Set A) (w : Outcome N) : Set (ℕ → A) :=
  {x | ∀ i, x i.val ∈ chooseSide s (w i)}

omit [IsProbabilityMeasure ν] in
theorem Cylinders.masks (r : Cylinders μ ν) {s : Set A} (h : MeasurableSet s)
    (w : Outcome N) : ν.real (patterns s w) = bin (μ.real s) w := by
  unfold patterns
  rw [r _ _ (by intro i;unfold chooseSide;split;exact h;exact h.compl)]
  apply prod_congr rfl
  intro i _
  cases e : w i <;> simp [chooseSide,weight,measureReal_compl h]

def lowCount (s : Set A) (N z : ℕ) : Set (ℕ → A) :=
  {x | 256*2^z * #{i : Fin N | x i.val ∈ s} < N}

omit [MeasurableSpace A] in
theorem failure_subset (s : Set A) (N z : ℕ) :
    lowCount s N z ⊆ ⋃ w ∈ bad N z, patterns s w := by
  intro x h
  let w := fun i : Fin N => decide (x i.val ∈ s)
  have e : ones w = #{i : Fin N | x i.val ∈ s} := by simp [ones,w]
  refine Set.mem_iUnion₂.mpr ⟨w,mem_filter.mpr ⟨mem_univ _,by rw [e];exact h⟩,?_⟩
  intro i
  by_cases v : x i.val ∈ s <;> simp [chooseSide,w,v]

theorem Cylinders.estimate (r : Cylinders μ ν) {s : Set A} (h : MeasurableSet s)
    (a : 1/(64*2^z:ℝ) ≤ μ.real s) (N : ℕ) :
    ν.real (lowCount s N z) ≤ exp (-loss N z) := by
  refine (measureReal_mono (failure_subset s N z) (measure_ne_top _ _)).trans
    ((measureReal_biUnion_finset_le _ _).trans ?_)
  simp_rw [r.masks h]
  exact rare N z a measureReal_le_one

end
end EpsNets3D.Transversals.DigitalLaw
