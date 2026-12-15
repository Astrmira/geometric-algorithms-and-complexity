module

public import Mathlib.MeasureTheory.Measure.Real
public import Mathlib.MeasureTheory.Measure.Typeclasses.Probability
public import Mathlib.MeasureTheory.Constructions.BorelSpace.Basic
public import EpsNetsAnalysis.Transversals.Remaining.EntropyFinite

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob MeasureTheory
open scoped Classical
noncomputable section

variable {X J B : Type} [MeasurableSpace X] {f : X → J}

def Partitioned (f : X → J) := ∀ j, MeasurableSet (f ⁻¹' {j})

def profile [Fintype J] (μ : Measure X) [IsProbabilityMeasure μ] {f : X → J}
    (m : Partitioned f) : Law J where
  mass j := μ.real (f ⁻¹' {j})
  nonneg _ := measureReal_nonneg
  total := by
    rw [sum_measureReal_preimage_singleton _ (fun j _ => m j)]
    simp

theorem profile_mass [Fintype J] (μ : Measure X) [IsProbabilityMeasure μ]
    (m : Partitioned f) (v : J → Prop) [DecidablePred v] :
    mass (profile μ m) (univ.filter v) = μ.real {x | v (f x)} := by
  simp only [mass,profile]
  rw [sum_measureReal_preimage_singleton _ (fun j _ => m j)]
  congr 1
  ext x; simp

def record (f : X → J) (w : B → Set X) (x : X) : J × (B → Bool) :=
  (f x,fun i => decide (x ∈ w i))

theorem record_pieces [Fintype B] (m : Partitioned f) {w : B → Set X}
    (a : ∀ i, MeasurableSet (w i)) : Partitioned (record f w) := by
  rintro ⟨j,b⟩
  let good := fun i => {x | decide (x ∈ w i) = b i}
  have p (i) : MeasurableSet (good i) := by
    unfold good
    cases b i
    · simp only [decide_eq_false_iff_not]; exact (a i).compl
    · simpa using a i
  have eq : record f w ⁻¹' {(j,b)} = (f ⁻¹' {j}) ∩ ⋂ i,good i := by
    ext x
    simp [record,good,funext_iff]
  rw [eq]; exact (m j).inter (MeasurableSet.iInter p)

theorem range_pieces (m : Partitioned f) : Partitioned (Set.rangeFactorization f) := by
  intro j
  have eq : Set.rangeFactorization f ⁻¹' {j} = f ⁻¹' {j.val} := by
    ext x
    exact Subtype.ext_iff
  rw [eq]; exact m _

-- 给定有限个可测问题，每个非空签名单元只取一个原像，保留所有格质量及测试质量。
theorem finite_model [Fintype J] [Fintype B] (μ : Measure X) [IsProbabilityMeasure μ]
    (m : Partitioned f) {w : B → Set X} (a : ∀ i, MeasurableSet (w i)) :
    ∃ (I : Type) (_ : Fintype I) (P : Law I) (g : I → X),
      (pushed P (f ∘ g)).mass = (profile μ m).mass ∧
      ∀ i, mass P (univ.filter (fun z => g z ∈ w i)) = μ.real (w i) := by
  let I := ↥(Set.range (record f w))
  let : Fintype I := Fintype.ofFinite I
  let k : X → I := Set.rangeFactorization (record f w)
  have hm : Partitioned k := range_pieces (record_pieces m a)
  choose g hg using (show Function.Surjective k from Set.rangeFactorization_surjective)
  have eq (x : X) : record f w (g (k x)) = record f w x :=
    congrArg Subtype.val (hg (k x))
  refine ⟨I,_,profile μ hm,g,?_,?_⟩
  · funext j
    change mass (profile μ hm) (univ.filter (fun z => f (g z) = j)) = μ.real (f ⁻¹' {j})
    rw [profile_mass]
    congr 1
    ext x
    exact (congrArg Prod.fst (eq x)).congr_left
  · intro i
    rw [profile_mass]
    congr 1
    ext x
    have l : decide (g (k x) ∈ w i) = decide (x ∈ w i) := congrFun (congrArg Prod.snd (eq x)) i
    simpa using congrArg (fun v => v = true) l

end
end EpsNets3D.Transversals.GridEntropy
