module

public import EpsNetsAnalysis.Transversals.Tower.Lower
public import EpsNetsAnalysis.Transversals.Tower.LP

@[expose] public section

namespace EpsNets3D.Transversals.Tower
noncomputable section
open scoped Classical
open Finset

open Real Packet Nav

variable {A B X L I J W V Z : Type} {k d n : ℕ} {s t p q ξ : ℝ} {r : Rates ξ}
  [Fintype X] [Fintype L] [Fintype I] [Fintype J] [Fintype W] [Fintype V]
  [DecidableEq I] [DecidableEq J] [DecidableEq L] [DecidableEq X] [DecidableEq W]

variable (T : Model r k X L) (f : W → I → J)


/-- 同一站点族只需夹在两张覆盖表之间。下表提供分数解，上表控制每个整数解。 -/
structure Ledger (V : Type) [Fintype V] (u v : ℝ) where
  earns : V → V → Prop
  allows : V → V → Prop
  weights : V → ℝ
  fractional : Feasible earns weights
  mass : (∑ i,weights i)=u
  integral : ∀ S,Cover allows S → v ≤ S.card

def income (r : Rates ξ) (k : ℕ) (I W : Type) [Fintype I] [Fintype W] (s : ℝ) :=
  (Fintype.card W:ℝ)*price r k I/s

def ledger [Nonempty I] (e : ξ ≤ 1/6) (h : 2 ≤ k) (l : 1 ≤ frac r k J)
    (z : congestion f s) (c : price r k I ≤ s) (p : 0 < s) :
    Ledger (Site I J W T) (frac r k J) (income r k I W s) where
  earns := accepts T f
  allows := admits T f
  weights := weight I J W T
  fractional := affordable T f e h l
  mass := total T (by omega) e
  integral _ a := lower z a c p

def count (r : Rates ξ) (k ni nj nw : ℕ) :=
  ni*nj*(r.radix^k*k)+nw*(r.radix^k)^(ni+1)

omit [DecidableEq X] [DecidableEq W] [DecidableEq L] [DecidableEq J] in
theorem size_bound :
    Fintype.card (Site I J W T) ≤ count r k (Fintype.card I) (Fintype.card J) (Fintype.card W) := by
  have b : Fintype.card (Test I T) ≤ Fintype.card (Query X I) :=
    Fintype.card_le_of_injective _ Subtype.val_injective
  rw [Fintype.card_sum,Fintype.card_prod,Fintype.card_prod,Fintype.card_prod,T.labels,T.inputs,
    count,mul_assoc (Fintype.card I)]
  apply Nat.add_le_add_left
  apply Nat.mul_le_mul_left
  rw [Fintype.card_prod,Fintype.card_fun,T.inputs] at b
  rw [pow_succ']
  exact b

end
end EpsNets3D.Transversals.Tower
