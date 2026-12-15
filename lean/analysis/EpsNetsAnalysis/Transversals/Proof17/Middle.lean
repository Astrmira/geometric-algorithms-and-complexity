module

public import EpsNetsAnalysis.Transversals.Proof17.SideCriterion

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}

abbrev Inc := Arc × Bool

def incident (i : Label) : List Inc :=
  (order.flatMap fun e => [(e,false),(e,true)]).filter fun a => decide (tip a.1 a.2 = i)

def content (a : Inc) := bucket a.1 a.2

def Fails (i : Label) (u v w : Payload) :=
  ∃ j : Label, j ≠ i ∧ (has u j ↔ has w j) ∧ ¬(has u j ↔ has v j)

instance (i : Label) (u v w : Payload) : Decidable (Fails i u v w) := by
  unfold Fails;infer_instance

def separatedAt (i : Label) : Bool :=
  let l := incident i
  l.all fun a => l.all fun b => l.all fun c =>
    decide (a.1 ≠ b.1 → a.1 ≠ c.1 → b.1 ≠ c.1 → Fails i (content a) (content b) (content c))

set_option maxRecDepth 12000 in
set_option maxHeartbeats 4200000 in
theorem all_middle : ∀ i, separatedAt i = true := by decide +kernel

theorem inside (h : e ∈ group f i) : (e,f e) ∈ incident i := by
  refine List.mem_filter.mpr ⟨List.mem_flatMap.mpr ⟨e,enumerated e,?_⟩,
    decide_eq_true (mem_filter.mp h).2⟩
  cases f e <;> simp

theorem fails_middle {a b c : Arc} (h : a ∈ group f i) (t : b ∈ group f i) (r : c ∈ group f i)
    (ab : a ≠ b) (ac : a ≠ c) (bc : b ≠ c) :
    Fails i (bucket a (f a)) (bucket b (f b)) (bucket c (f c)) := by
  have m := all_middle i
  unfold separatedAt at m
  simp only [List.all_eq_true,decide_eq_true_eq] at m
  exact m _ (inside h) _ (inside t) _ (inside r) ab ac bc

end
end EpsNets3D.Transversals.Records.Assign
