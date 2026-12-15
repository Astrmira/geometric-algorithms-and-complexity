module

public import EpsNetsAnalysis.Transversals.Proof19.CapTransfer

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Guard
variable {m d : ℕ} {p : ℝ}

variable {b : ℝ}

def LevelOne {I J : Type} [Fintype I] (R : I → J → Prop) (b : ℝ) :=
  (∃ E, Relax R 1 true E ∧ E cost = b) ∧
    ∀ {c : Bool} E, Relax R 1 c E → b ≤ E cost

theorem common (m : ℕ) (a : 1 ≤ p*3) (v : p ≤ 1) :
    Relax (through (m:=m)) 1 true (dilute p) := by
  apply valid (by linarith) v
  · intro i
    rw [row,length]
  intro i
  rw [row,length];norm_num;exact a

theorem base_value (h : 0 < m) :
    LevelOne (through (m:=m)) ((Fintype.card (Site m):ℝ)/3) := by
  refine ⟨⟨_,common m (p:=1/3) (by norm_num) (by norm_num),by rw [price];ring⟩,?_⟩
  intro c E a
  have l := estimate h (fun i => E (bit i)) (fun _ => 0) (by simp)
    (fun j => by rw [add_zero]; exact local_le a j)
  simpa only [cost_sum,map_sum,sum_const_zero,add_zero] using l

theorem euclidean_value (h : 0 < m) :
    opt (scheme (through (m:=m))) = opt (through (m:=m)) ∧
    LevelOne (scheme (through (m:=m))) ((Fintype.card (Site m):ℝ)/3) := by
  have : Nonempty (Line m) := ⟨axial h 0⟩
  obtain ⟨E,u,c⟩ := (base_value h).1
  obtain ⟨G,v,e⟩ := core_moment u
  exact ⟨core_cost (feasible m),⟨G,v,e.trans c⟩,fun _ r => euclid_lower h r⟩

theorem hyperbolic_value (h : 0 < m) {f : Sites (Site m) (Line m) → ℝ × Space d}
    (e : Image through f) :
    opt (tests f) = opt (through (m:=m)) + 1 ∧
    LevelOne (tests f) ((Fintype.card (Site m):ℝ)/3+1) := by
  obtain ⟨E,u,c⟩ := (base_value h).1
  obtain ⟨o,G,v,l⟩ := carried (feasible m) e u
  exact ⟨o,⟨G,v,l.trans (by rw [c])⟩,fun _ r => hyper_lower h e r⟩

end
end EpsNets3D.Transversals.Hard.Affine
