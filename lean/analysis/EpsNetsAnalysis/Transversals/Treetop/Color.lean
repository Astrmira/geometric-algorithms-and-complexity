module

public import EpsNetsAnalysis.Transversals.Treetop.Tetra

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}

open Real Filter Topology

variable {l K : ℕ} {δ ε : ℝ}


def WeakColor {I : Type} (V : Fin n → Vec) (f : Fin n → I) :=
  ∀ s, NoSimplex.Side V s → ∀ z, ¬ ∀ i ∈ s, f i=z

theorem no_mono {I : Type} [Fintype I] {V : Fin n → Vec}
    (h : ∀ s, IndependentFacets V s → (s.card:ℝ) ≤ bound ε n)
    {f : Fin n → I} (e : WeakColor V f) :
    (n:ℝ) ≤ Fintype.card I * bound ε n := by
  let s (z : I) := univ.filter (fun i => f i=z)
  have p (z : I) : IndependentFacets V (s z) := by
    intro t m u
    exact e t m z (fun i v => (mem_filter.mp (u v)).2)
  have r : ∑ z, (s z).card = n := by
    simp only [s,card_filter]
    rw [sum_comm]
    simp
  have g := sum_le_sum (s:=univ) fun z _ => h _ (p z)
  rwa [← Nat.cast_sum,r,sum_const,card_univ,nsmul_eq_mul] at g

end Levels

end
end EpsNets3D.Transversals.Treetop
