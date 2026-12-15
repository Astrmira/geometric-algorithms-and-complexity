module

public import EpsNetsAnalysis.Transversals.Oct16.Purchase

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

open Dyadic16

variable (p : 1 ≤ k)

theorem valid (a : 1 ≤ b) : Solvable (narrow (b:=b) p) := by
  have q : 0 < Fintype.card (Row b k) := by rw [row_count b p];positivity
  rintro (i|j)
  · exact ⟨.inl i,trivial⟩
  obtain ⟨i,hi⟩ := card_pos.mp (rich q j)
  exact ⟨.inl i,(mem_filter.mp hi).2⟩

def turnstile (a : 1 ≤ b) (c : 8*(2:ℝ)^k*b*k ≤ base^b) :
    Tower.Ledger (Site b p) (lp (narrow (b:=b) p)) ((b:ℝ)*(k+1)*2^k) where
  earns := narrow p
  allows := broad p
  weights := (valid p a).optimal.choose
  fractional := (valid p a).optimal.choose_spec.1
  mass := (valid p a).optimal.choose_spec.2
  integral := purchase p c

end
end EpsNets3D.Transversals.Oct16
