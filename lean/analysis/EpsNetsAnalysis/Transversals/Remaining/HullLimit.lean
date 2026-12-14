module

public import EpsNetsAnalysis.Transversals.Remaining.HullLaw
public import EpsNetsAnalysis.Transversals.Remaining.RecordReduce

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

open MeasureTheory Filter Topology

variable [Fintype I] {p : Law I} {μ : Measure ℝ}

def Cloud (I : Type) := ∀ n : ℕ, Copies I n → Space 3
def Fits (R : I → J → Prop) (v : Cloud I) :=
  ∀ n, SeenBy (liftHits R Prod.fst) (v n) ∧ Function.Injective (v n)

def Heights (v : Cloud I) (p : Law I) (μ : Measure ℝ) :=
  ∀ m : ℕ, 5 ≤ m → m ≤ 13 →
    Tendsto (fun n => fixedHeights (divided p n) (v n) m) rising (𝓝 (vertices μ m))

theorem from_heights {v : Cloud I} (f : Fits R v) (h : Heights v p μ)
    (c : ∀ n, ShortColors (v n)) : Start R p μ := by
  intro m lo hi
  have a := h m (by omega) hi
  have b := h (m-1) (by omega) (by omega)
  have e : Tendsto (fun n => init m (fixedHeights (divided p n) (v n)) (usefulMass R p))
      rising (𝓝 (init m (vertices μ) (usefulMass R p))) :=
    (((a.const_mul (4-(m:ℝ))).add (b.const_mul (m:ℝ))).add_const _).div_const 4
  exact ge_of_tendsto e (Eventually.of_forall fun n =>
    copy_price p R (v n) (c n) (f n).1 (f n).2 m (by omega) hi)

theorem lift_law {v : Cloud I} {q : ℝ} (f : Fits R v) (h : Heights v p μ)
    (c : ∀ n, ShortColors (v n)) [IsProbabilityMeasure μ]
    (w : Envelope μ q (usefulMass R p)) : SampleLaw R p q :=
  ⟨μ,inferInstance,w,from_heights f h c⟩

end
end EpsNets3D.Transversals.Records
