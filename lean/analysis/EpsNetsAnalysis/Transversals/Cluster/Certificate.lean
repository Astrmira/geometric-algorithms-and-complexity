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

theorem directions : ∀ i : Label,0 < (site i).u^2+(site i).v^2 := by decide +kernel

theorem circles : ∀ r : Row, 0 < (data r).a ∧ (data r).b ≠ 0 := by decide +kernel

theorem chart : ∀ (r : Row) (i : Label),
    if contact r i then ¬full r i ∧ score r i=0 ∧ tangent r i=0
    else if full r i then score r i < 0 else 0 < score r i := by decide +kernel

theorem size : ∀ r : Row,(univ.filter (full r)).card ≤ 6 := by decide +kernel

theorem triple : ∀ r : Row, ¬closed r 0 ∨ ¬closed r 1 ∨ ¬closed r 4 := by decide +kernel

theorem direction : ∀ (i : Label) (b : Bool),∃ r : Row, closed r i ∧ side r ≠ b := by
  decide +kernel

theorem singles : ∀ i : Label, ∃ e : Arc,contact (key e) i := by decide +kernel

theorem pairs : ∀ i j : Label, ∃ e : Arc, closed (key e) i ∧ closed (key e) j ∧
    (i=j → full (key e) i) := by decide +kernel

theorem labels : ∀ i j : Label, i ≠ j → ∃ r : Row,closed r i ∧ ¬closed r j := by
  decide +kernel

theorem rows : ∀ r t : Row,r ≠ t → ∃ i : Label, ¬(closed r i ↔ closed t i) := by
  decide +kernel

end
end EpsNets3D.Transversals.Cluster
