module

public import EpsNetsAnalysis.Transversals.DigitalLaw.Fair
public import EpsNetsAnalysis.Transversals.Addresses.Visits

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

open Lines.Lattice
variable {μ : Measure Bits} {L : Resolution}

def fiber (L : Resolution) (g : L.Group) (a : L.Label) := {x | L.block x = (L.t,g,a)}
def lineEvent (L : Resolution) (g : L.Group) (j : L.Line) := {x | L.event g j x}

theorem disj (L : Resolution) (g : L.Group) :
    Pairwise (Function.onFun Disjoint (fiber L g)) := by
  intro a b h
  apply Set.disjoint_left.mpr
  intro x u v
  have e : (L.t,g,a) = (L.t,g,b) :=
    (show L.block x = _ from u).symm.trans v
  exact h (congrArg (fun t => t.2.2) e)

theorem line_union (L : Resolution) (g : L.Group) (j : L.Line) :
    lineEvent L g j = ⋃ a ∈ L.row j, fiber L g a := by
  ext x
  constructor
  · rintro ⟨u,v,w⟩
    exact Set.mem_iUnion₂.mpr ⟨_,w,Prod.ext u (Prod.ext v rfl)⟩
  intro e
  obtain ⟨a,h,l⟩ := Set.mem_iUnion₂.mp e
  change L.block x = _ at l
  simp only [Resolution.block,Prod.mk.injEq] at l
  exact ⟨l.1,l.2.1,l.2.2.symm ▸ h⟩

theorem line_measurable (L : Resolution) (g : L.Group) (j : L.Line) :
    MeasurableSet (lineEvent L g j) := by
  rw [line_union]
  exact MeasurableSet.biUnion (L.row j).countable_toSet (fun _ _ => block_measurable _ _)

theorem line_probability [IsProbabilityMeasure μ] (a : Fair μ)
    (g : L.Group) (j : L.Line) :
    μ.real (lineEvent L g j) = (L.row j).card * dy L.len := by
  rw [line_union,measureReal_biUnion_finset ((disj L g).set_pairwise (L.row j : Set L.Label))
    (fun _ _ => block_measurable _ _) (fun _ _ => measure_ne_top _ _)]
  unfold fiber
  simp_rw [a.block]
  rw [sum_const,nsmul_eq_mul]

theorem heavy [IsProbabilityMeasure μ] (a : Fair μ)
    (g : L.Group) (j : L.Line) (v : L.large j) :
    1/(64*2^L.z:ℝ) ≤ μ.real (lineEvent L g j) := by
  rw [line_probability a,dy,←mul_div_assoc,mul_one,div_le_div_iff₀
    (by positivity) (by positivity)]
  have h : (2:ℝ)^L.len = 16*size L.t L.n * 2^L.z := by exact_mod_cast L.length_pow
  have b : (size L.t L.n:ℝ) ≤ 4*(L.row j).card := by
    unfold Resolution.large at v
    exact_mod_cast v.le
  rw [h]
  linarith only [mul_le_mul_of_nonneg_right b (pow_nonneg (by norm_num : (0:ℝ)≤2) L.z)]

end
end EpsNets3D.Transversals.DigitalLaw
