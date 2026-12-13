module

public import EpsNetsAnalysis.Transversals.Cluster.Data

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

set_option maxRecDepth 12000
set_option maxHeartbeats 1600000

def wa (e : Arc) := (data (key e)).wa
def wb (e : Arc) := (data (key e)).wb
def bulk (i : Label) (w : Arc → ℕ) := ∑ e : Arc, if full (key e) i then w e else 0
def tip (i : Label) (w : Arc → ℕ) := ∑ e : Arc, if contact (key e) i then w e else 0
def half (b : Bool) (w : Arc → ℕ) := ∑ e : Arc, if side (key e) = b then w e else 0

theorem totals : (∑ e,wa e) = 56 ∧ (∑ e,wb e) = 84 := by decide +kernel

theorem sides : ∀ b,4 * half b wa ≤ 3*56 ∧ 4 * half b wb ≤ 3*84 := by decide +kernel

theorem uniform : ∀ i,
    bulk i wa + tip i wa = 14 ∧ bulk i wa + bulk i wb + tip i wb = 33 ∧
      bulk i wb = 18 := by decide +kernel

end
end EpsNets3D.Transversals.Cluster
