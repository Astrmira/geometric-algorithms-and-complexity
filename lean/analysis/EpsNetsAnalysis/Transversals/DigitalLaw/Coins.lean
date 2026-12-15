module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Eventual
public import Mathlib.Probability.UniformOn

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

open ProbabilityTheory
variable {A : Type} [MeasurableSpace A]

theorem prefix_law (μ : Measure A) (ν : Measure (ℕ → A))
    (r : ∀ n (g : ℕ → Set A), (∀ i ∈ range n, MeasurableSet (g i)) →
      ν (Set.pi (range n : Set ℕ) g) = ∏ i ∈ range n, μ (g i)) :
    Cylinders μ ν := by
  intro n f h
  let g := fun i : ℕ => if e : i < n then f ⟨i,e⟩ else Set.univ
  have w (i : ℕ) (e : i ∈ range n) : MeasurableSet (g i) := by
    rw [show g i = f ⟨i,mem_range.mp e⟩ by simp [g,mem_range.mp e]]
    exact h _
  have v : {x : ℕ → A | ∀ i, x i.val ∈ f i} = Set.pi (range n : Set ℕ) g := by
    ext x
    constructor
    · intro e i l
      have a := mem_range.mp l
      simpa [g,a] using (e (⟨i,a⟩ : Fin n))
    intro e i
    simpa [g,i.isLt] using e i.val (mem_range.mpr i.isLt)
  rw [Measure.real_def,v,r _ _ w,ENNReal.toReal_prod,
    ←Fin.prod_univ_eq_prod_range]
  apply prod_congr rfl
  intro i _
  simp [g,Measure.real_def]

def coin : Measure (Fin 2) := uniformOn Set.univ

instance coin_prob : IsProbabilityMeasure coin :=
  isProbabilityMeasure_uniformOn (Set.finite_univ) Set.univ_nonempty

theorem coin_one (x : Fin 2) : coin.real {x} = 1/2 := by
  simp [Measure.real_def,coin,uniformOn_univ]

theorem fair_bits {μ : Measure Bits} (m : Cylinders coin μ) : Fair μ := by
  intro k i
  have e : {x : Bits | lo x k = i} =
      {x : Bits | ∀ j : Fin k, x j.val ∈ ({digits i.val j.val} : Set (Fin 2))} := by
    ext x
    change lo x k = i ↔ ∀ j : Fin k, x j.val = digits i.val j.val
    have a := lo_eq (x:=x) (y:=digits i.val) (n:=k)
    rw [lo_digits] at a
    exact a.trans ⟨fun u j => u _ j.isLt, fun u j b => u ⟨j,b⟩⟩
  rw [e,m k _ (fun _ => measurableSet_singleton _)]
  simp [coin_one,dy]


end
end EpsNets3D.Transversals.DigitalLaw
