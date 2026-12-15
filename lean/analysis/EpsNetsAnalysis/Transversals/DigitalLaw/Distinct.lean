module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Eventual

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

omit [IsProbabilityMeasure ν] in
theorem two_coords (d : Cylinders μ ν) {A : Set Bits} (h : MeasurableSet A) (e : k ≠ l) :
    ν.real {x | x k ∈ A ∧ x l ∈ A} = μ.real A ^ 2 := by
  let n := k+l+1
  let a : Fin n := ⟨k,by unfold n;omega⟩
  let b : Fin n := ⟨l,by unfold n;omega⟩
  have g : b ≠ a := fun v => e (congrArg Fin.val v.symm)
  let f := fun i : Fin n => if i=a ∨ i=b then A else Set.univ
  have m : ∀ i, MeasurableSet (f i) := by
    intro i
    unfold f
    split
    · exact h
    exact MeasurableSet.univ
  have t : {x : ℕ → Bits | x k ∈ A ∧ x l ∈ A} = {x | ∀ i, x i.val ∈ f i} := by
    ext x
    constructor
    · rintro ⟨u,v⟩ i
      unfold f
      split
      next y => rcases y with rfl|rfl <;> assumption
      exact Set.mem_univ _
    intro w
    exact ⟨by simpa [f,a] using w a, by simpa [f,b] using w b⟩
  rw [t,d n f m]
  rw [←prod_subset (subset_univ ({a,b} : Finset (Fin n))) (by
    intro i _ hi
    simp only [mem_insert,mem_singleton] at hi
    simp [f,hi])]
  simp [f,g.symm,sq]

theorem collision (u : Fair μ) (d : Cylinders μ ν) (e : k ≠ l) (n : ℕ) :
    ν.real {x | x k = x l} ≤ dy n := by
  let f := fun i : Fin (2^n) => {x : ℕ → Bits | lo (x k) n = i ∧ lo (x l) n = i}
  have c : {x : ℕ → Bits | x k = x l} ⊆ ⋃ i, f i := by
    intro x v
    change x k = x l at v
    exact Set.mem_iUnion.mpr ⟨lo (x l) n,congrArg (fun y => lo y n) v,rfl⟩
  refine (measureReal_mono c (measure_ne_top _ _)).trans
    ((measureReal_iUnion_fintype_le _).trans ?_)
  have a (i : Fin (2^n)) : ν.real (f i) = dy n ^ 2 := by
    rw [←u n i]
    exact two_coords d (lo_measurable n (measurableSet_singleton i)) e
  simp_rw [a]
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul]
  unfold dy
  push_cast
  exact le_of_eq (by field_simp)

theorem distinct (u : Fair μ) (d : Cylinders μ ν) :
    ∀ᵐ x ∂ν, Function.Injective (toSamples x) := by
  have r (k l : ℕ) : ∀ᵐ x ∂ν, toSamples x k = toSamples x l → k = l := by
    by_cases v : k=l
    · exact ae_of_all _ fun _ _ => v
    have a : ν.real {x | x k = x l} ≤ 0 :=
      ge_of_tendsto dy_limit (Eventually.of_forall (collision u d v))
    have b : ν {x | x k = x l} = 0 :=
      (measureReal_eq_zero_iff (measure_ne_top _ _)).mp (le_antisymm a measureReal_nonneg)
    rw [ae_iff]
    apply measure_mono_null _ b
    intro x w
    exact point_inj (not_imp.mp w).1
  filter_upwards [ae_all_iff.mpr (fun k => ae_all_iff.mpr (r k))] with x h
  exact fun {i j} => h i j

end
end EpsNets3D.Transversals.DigitalLaw
