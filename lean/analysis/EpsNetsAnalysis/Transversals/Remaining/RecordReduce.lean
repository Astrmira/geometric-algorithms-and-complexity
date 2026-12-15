module

public import EpsNetsAnalysis.Transversals.Remaining.RecordSpatial

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

open MeasureTheory

def Start (R : I → J → Prop) (p : Law I) (μ : Measure ℝ) :=
  ∀ m : ℕ, 6 ≤ m → m ≤ 13 → paid R p m ≤ init m (vertices μ) (usefulMass R p)

def SampleLaw (R : I → J → Prop) (p : Law I) (q : ℝ) :=
  ∃ μ : Measure ℝ, IsProbabilityMeasure μ ∧ Envelope μ q (usefulMass R p) ∧ Start R p μ

def Sampling (R : I → J → Prop) (z : Bool) :=
  6 ≤ opt R → opt R ≤ 12 → ∀ p : Law I, Rich R p (threshold z (opt R)) →
    SampleLaw R p (threshold z (opt R))

theorem threshold_pos (z : Bool) {k : ℕ} (h : 0 < k) : 0 < threshold z k := by
  unfold threshold
  split <;> positivity

theorem sample_excluded (z : Bool) (lo : 6 ≤ opt R) (hi : opt R ≤ 12)
    (s : SampleLaw R p (threshold z (opt R)))
    (endpay : Complete R p (threshold z (opt R)) (repair z (opt R))) : False := by
  obtain ⟨μ,prob,h,early⟩ := s
  obtain ⟨P,e,k,m,w⟩ := catalogue z (opt R) lo hi
  obtain ⟨a,g,b⟩ := Plan.read w
  obtain ⟨_,_,hm,t,_⟩ := (Plan.parts a).1
  have y : P.q = threshold z (opt R) := by rw [Plan.q_eq,e,k]
  have v : P.tail = repair z (opt R) := by rw [Plan.tail,e,k];rfl
  have E : Envelope μ P.q (usefulMass R p) := y.symm ▸ h
  have pay := endpay.recover P.T
  have u := paid_tail R p t.le
  apply Plan.excluded a g b E
  rw [k,v,y]
  exact pay.trans (add_le_add_left (u.trans (add_le_add_left (early P.m hm m) _)) _)

end
end EpsNets3D.Transversals.Records
