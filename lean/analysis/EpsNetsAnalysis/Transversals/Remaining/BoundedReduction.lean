module

public import EpsNetsAnalysis.Transversals.Remaining.LatticeCap

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

def numberBound (n k : ℕ) := 2*factorSize k (height k)*(n+1)^8

def allBound (n k : ℕ) :=
  let h := height k
  let N := numberBound n k
  endCap N n k h (ceilingCost N (8*h) (alphabet h * N))

def oneCount (n k : ℕ) := 1+(n+(k+n*n)*(k+1))

def oneBound (n k : ℕ) := endCap (oneCount n k) n k (height k) 0

theorem ceiling_le {R D Q R' Q' : ℕ} (a : R ≤ R') (b : Q ≤ Q') :
    ceilingCost R D Q ≤ ceilingCost R' D Q' := by
  unfold ceilingCost weight base power
  gcongr

variable {n k : ℕ}

theorem one_bounded (g : Input n k) (p : 0 < k) :
    ∃ P : Sites 1 n k Unit → Vec ((Axis (height k) ⊕ Empty) ⊕ Unit),
    (∀ i j, |P i j| ≤ oneBound n k) ∧ Fintype.card (Sites 1 n k Unit) = oneCount n k ∧
    Fintype.card ((Axis (height k) ⊕ Empty) ⊕ Unit) = 11+8*height k ∧
    Function.Injective P ∧ NoTies P ∧
    (g.clique ↔ SingleYes (metricZ P) (.inl 0) k) := by
  obtain ⟨r⟩ := copies_exist (logarithm p).1 (logarithm p).2
  have e : Fintype.card (Sites 1 n k Unit) = oneCount n k := by
    simp [Sites,Core,Check,oneCount]
  exact ⟨(single g r).place, (single g r).coordinate_bound le_rfl e.le,e,single_budget g p r⟩

theorem full_bounded (g : Input n k) (p : 0 < k) :
    ∃ L, 0 < L ∧ L ≤ numberBound n k ∧
    ∃ P : AllSites n k L → Vec (Axes k), (∀ i j, |P i j| ≤ allBound n k) ∧ Goal g L P := by
  obtain ⟨pos,b⟩ := logarithm p
  obtain ⟨r⟩ := copies_exist pos b
  obtain ⟨L,y,lo,hi⟩ := scales_exist n k (height k) pos
  let U := many g r b y
  have a := sites_cap lo hi
  have m : L^(4*height k) ≤ numberBound n k := by
    unfold numberBound
    linarith only [hi,Nat.zero_le (L^(4*height k))]
  have v : L ≤ numberBound n k := (Nat.le_self_pow (by positivity : 4*height k ≠ 0) L).trans m
  refine ⟨L,y,v,U.place,?_,dimension _,a,untie_injective _,unique_pairs _,U.equivalence p lo⟩
  exact U.coordinate_bound (ceiling_le m (Nat.mul_le_mul_left _ v)) a

end
end EpsNets3D.Transversals.Parametric
