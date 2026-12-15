module

public import EpsNetsAnalysis.Transversals.Proof17.BalanceTable

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}
variable {w : Weights} {d : Bool}

/-- 布尔值为真表示圆心横坐标为正，空项表示两侧均可达。 -/
def fixed : Payload → Option Bool := ![
  some true,some false,some false,some false,some true,some true,some true,some true,some true,some true,none,some true,some true,some true,some false,some true,some true,some false,some true,some false,some false,some false,some false,some false,none,some false,none,some true,some true,some false,some false,some false,some true,some false,some false,some false,some false,some false,some false,some false,some false,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some true,some false,some false,some false,some false,some false,some false,none,some false,none,some false,some false,some false,some false,some false,some true]

def mass (w : Weights) := (w.map Prod.snd).sum

def through (w : Weights) (i : Label) :=
  (w.map fun p => if has p.1 i then p.2 else 0).sum

def margin (w : Weights) (d : Bool) :=
  (w.map fun p => if fixed p.1 = some d then p.2 else 0).sum

def Balanced (w : Weights) :=
  0 < mass w ∧ (∀ i, 14*through w i = 3*mass w) ∧ (∀ d, 3*mass w ≤ 14*margin w d)

instance (w : Weights) : Decidable (Balanced w) := by unfold Balanced;infer_instance

set_option maxRecDepth 18000
set_option maxHeartbeats 7200000

theorem census :
    (univ.filter (fun u => fixed u = some false)).card = 34 ∧
    (univ.filter (fun u => fixed u = some true)).card = 33 ∧
    (univ.filter (fun u => fixed u = none)).card = 5 := by decide +kernel

theorem marginals : rows.all (fun w => decide (Balanced w)) = true := by decide +kernel

theorem balance (h : Admitted f) : ∃ w, Compatible f w ∧ Balanced w := by
  obtain ⟨w,t,r⟩ := completeness every_choice h
  exact ⟨w,r,of_decide_eq_true (List.all_eq_true.mp marginals w t)⟩

end
end EpsNets3D.Transversals.Records.Assign
