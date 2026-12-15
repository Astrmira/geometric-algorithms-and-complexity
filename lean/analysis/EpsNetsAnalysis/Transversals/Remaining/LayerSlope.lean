module

public import EpsNetsAnalysis.Transversals.Remaining.LayerLevel

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def zig (r k : ℕ) := ((r+1-k:ℕ):ℝ)
def bend (m r k : ℕ) := zig r k + zig r (m-1-k)
def slope (m r k : ℕ) := bend m r (k+1) - bend m r k
def curve (m r k : ℕ) := flag (k = r)+flag (m-3-k = r)

theorem zig_nn (r k : ℕ) : 0 ≤ zig r k := Nat.cast_nonneg _

theorem zig_step (r k : ℕ) :
    zig r (k+1)-zig r k = -flag (k ≤ r) := by
  unfold zig
  by_cases e : k ≤ r
  · rw [Nat.cast_sub (by omega : k+1 ≤ r+1),Nat.cast_sub (by omega : k ≤ r+1)]
    simp [flag,e]
  simp [flag,e,show r+1-(k+1)=0 by omega,show r+1-k=0 by omega]

theorem zig_curve (r k : ℕ) :
    zig r (k+2) - zig r (k+1) - (zig r (k+1)-zig r k) = flag (k = r) := by
  rw [zig_step r (k+1),zig_step]
  by_cases e : k = r
  · simp [e,flag]
  simp [flag,e,show k+1 ≤ r ↔ k ≤ r by omega]
  ring

theorem slope_flip {i k m : ℕ} (h : i+k = m-2) (l : 2 ≤ m) (r : ℕ) :
    slope m r i + slope m r k = 0 := by
  unfold slope bend
  rw [show m-1-(i+1) = k by omega,show m-1-i = k+1 by omega,
      show m-1-(k+1) = i by omega,show m-1-k = i+1 by omega]
  ring

theorem slope_step {m k : ℕ} (l : k+3 ≤ m) (r : ℕ) :
    slope m r (k+1)-slope m r k = curve m r k := by
  have a := zig_curve r k
  have b := zig_curve r (m-3-k)
  unfold slope bend curve
  rw [show m-1-(k+1+1) = m-3-k by omega,
      show m-1-(k+1) = m-3-k+1 by omega,show m-1-k = m-3-k+2 by omega]
  linear_combination a+b

theorem zig_sum (r k : ℕ) : zig r k = ∑ j ∈ range (r+1), flag (k ≤ j) := by
  rw [flag_sum]
  unfold zig
  rw [← Nat.card_Ico]
  apply congrArg (Nat.cast (R:=ℝ))
  apply congrArg card
  ext i
  simp [and_comm]

end
end EpsNets3D.Transversals.Records
