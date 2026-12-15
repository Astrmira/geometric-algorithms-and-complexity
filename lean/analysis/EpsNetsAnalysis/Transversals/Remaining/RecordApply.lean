module

public import EpsNetsAnalysis.Transversals.Remaining.RecordCatalogue
public import EpsNetsAnalysis.Transversals.Remaining.RecordSequence
public import EpsNetsAnalysis.Transversals.Remaining.RecordPositive

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open MeasureTheory
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {U : ℕ → ℝ}

def init (m : ℕ) (H U : ℕ → ℝ) :=
  ((4-(m:ℝ))*H m + m*H (m-1) + m*U (m-1))/4

def Account (k : ℕ) (q tail : ℝ) (H U : ℕ → ℝ) :=
  ∀ m T : ℕ, 6 ≤ m → m < T →
    (k:ℝ) ≤ init m H U + total (List.range' m (T-m)) U + tail/q*U T

def vertices (μ : Measure ℝ) (m : ℕ) := avg μ (hull m)

theorem charge_avg (b : Supported μ) (m : ℕ) :
    avg μ (charge m) = ((4-(m:ℝ))*vertices μ m + m*vertices μ (m-1))/4 := by
  unfold charge vertices
  rw [avg_div,b.add (f:=fun x => (4-(m:ℝ))*hull m x) (g:=fun x => (m:ℝ)*hull (m-1) x)
      (continuous_const.mul (ct_hull m)) (continuous_const.mul (ct_hull _)),
    avg_scale,avg_scale]

theorem Plan.excluded {p : Plan} (ok : p.legal = true) (grid : Grid p.n p.d p.polynomial p.bound)
    (strict : p.bound < 0) (e : Envelope μ p.q U)
    (bill : (p.K:ℝ) ≤ init p.m (vertices μ) U + total (List.range' p.m (p.T-p.m)) U + p.tail/p.q*U p.T) : False := by
  have a : 0 ≤ avg μ p.base := by
    apply e.base_nn ok
    rw [Plan.sum_cost ok,charge_avg e.support]
    unfold init at bill
    linarith
  have c : 0 ≤ avg μ p.polynomial := by
    unfold polynomial
    rw [e.support.add (ct_base p) (ct_adjust p)]
    exact add_nonneg a (e.adjust_nn ok)
  have d : Continuous p.polynomial := (ct_base p).add (ct_adjust p)
  exact strict.not_ge (c.trans (e.support.upper d (fun _ l r => interval grid l r)))

def threshold (z : Bool) (k : ℕ) : ℝ :=
  if z then 122/(25*(k:ℝ)) else 49/(10*(k:ℝ))
def repair (z : Bool) (k : ℕ) : ℝ := if z then 49/10 else k

theorem Plan.q_eq (p : Plan) : p.q = threshold p.final p.K := by
  unfold q u v threshold
  split <;> simp

theorem no_law (z : Bool) (k : ℕ) (lo : 6 ≤ k) (hi : k ≤ 12)
    (e : Envelope μ (threshold z k) U)
    (b : Account k (threshold z k) (repair z k) (vertices μ) U) : False := by
  obtain ⟨p,rfl,rfl,a,v,h⟩ := certified_grids z k lo hi
  rw [← Plan.q_eq] at e b
  obtain ⟨_,_,hm,ht,_⟩ := (Plan.parts a).1
  exact Plan.excluded a v h e (b p.m p.T hm ht)

end
end EpsNets3D.Transversals.Records
