module

public import EpsNetsAnalysis.Transversals.Remaining.SingleBudget
public import EpsNetsAnalysis.Transversals.Remaining.TagCount

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

open NetGraph

variable {n k h : ℕ}

def height (k : ℕ) := Nat.clog 2 (k+1)

theorem logarithm (p : 0 < k) : 0 < height k ∧ k+1 ≤ 2^height k :=
  ⟨Nat.clog_pos (by decide) (by omega),Nat.le_pow_clog (by decide) _⟩

def many (g : Input n k) (r : Copies k h) (a : k+1 ≤ 2^h) {L : ℕ} (y : 0 < L) :
    Layout (L^(4*h)) n k h (Extra (8*h)) (Book h L) :=
  ⟨g,r,makeCage r.pos a (selected h y)⟩

theorem one_reduction (g : Input n k) (p : 0 < k) :
    ∃ P : Sites 1 n k Unit → Vec ((Axis (height k) ⊕ Empty) ⊕ Unit),
    Fintype.card ((Axis (height k) ⊕ Empty) ⊕ Unit) = 11+8*height k ∧
    Function.Injective P ∧ NoTies P ∧
    (g.clique ↔ SingleYes (metricZ P) (.inl 0) k) := by
  obtain ⟨r⟩ := copies_exist (logarithm p).1 (logarithm p).2
  exact ⟨_,single_budget g p r⟩

abbrev AllSites (n k L : ℕ) := Sites (L^(4*height k)) n k (Book (height k) L)
abbrev Axes (k : ℕ) := (Axis (height k) ⊕ Extra (8*height k)) ⊕ Unit

def Goal (g : Input n k) (L : ℕ) (P : AllSites n k L → Vec (Axes k)) :=
  let R := L^(4*height k)
  let b := budget R k (amount n k (height k) L)
  Fintype.card (Axes k) = 17+48*height k ∧
  Fintype.card (AllSites n k L) ≤ 2*factorSize k (height k)*(n+1)^8 ∧
  Function.Injective P ∧ NoTies P ∧
  (g.clique ↔ DirectedYes (metricZ P) b) ∧
  (¬g.clique → ∀ G, Directed (metricZ P) G →
    2*b+R < 2*mass G ∧ gap k b (mass G))

theorem full_reduction (g : Input n k) (p : 0 < k) :
    ∃ L, 0 < L ∧ ∃ P, Goal g L P := by
  obtain ⟨pos,b⟩ := logarithm p
  obtain ⟨r⟩ := copies_exist pos b
  obtain ⟨L,y,lo,hi⟩ := scales_exist n k (height k) pos
  let U := many g r b y
  exact ⟨L,y,U.place,dimension _,sites_cap lo hi,untie_injective _,unique_pairs _,
    U.equivalence p lo⟩

end
end EpsNets3D.Transversals.Parametric
