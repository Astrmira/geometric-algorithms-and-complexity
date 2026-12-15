module

public import EpsNetsAnalysis.Transversals.Proof17.CenterRegion

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}
variable {d : Bool} {x y z : Center}

/-- 每个受限方向仅需取上下各一条圆心约束。消去纵坐标即可得到严格的横坐标界。 -/
def walls : Arc → (Label × Label) × (Label × Label) := ![
  ((1,4),(0,1)),((0,0),(1,2)),((0,0),(1,2)),((0,7),(7,1)),((0,0),(2,4)),((0,0),(3,1)),((0,0),(3,1)),((0,0),(0,0)),((0,0),(4,5)),((0,1),(0,5)),((0,0),(5,6)),((0,1),(0,4)),((0,0),(6,10)),((0,4),(0,1)),((0,0),(7,1)),((0,5),(0,1)),((0,0),(8,1)),((0,4),(0,1)),((0,0),(9,1)),((0,0),(13,10)),((0,1),(0,10)),((0,0),(10,11)),((0,1),(0,11)),((0,0),(10,12)),((0,1),(0,12)),((0,0),(14,13)),((22,0),(1,13)),((0,1),(1,13)),((0,0),(0,0)),((0,0),(14,15)),((22,0),(1,15)),((1,4),(4,16)),((0,1),(1,4)),((1,4),(4,17)),((0,1),(1,4)),((1,4),(4,18)),((0,1),(1,4)),((1,4),(4,19)),((4,16),(0,4)),((1,4),(4,20)),((4,16),(0,4)),((1,4),(4,21)),((4,16),(0,4)),((0,1),(1,25)),((1,4),(0,1)),((0,1),(1,25)),((0,1),(1,25)),((1,4),(0,1)),((0,10),(0,1)),((0,0),(25,4)),((0,10),(0,1)),((0,0),(26,4)),((1,14),(22,0)),((0,0),(27,4))]

def pick (e : Arc) (b : Bool) := if b then (walls e).2 else (walls e).1

def Exclude (r t : Form) (d : Bool) :=
  r.b < 0 ∧ 0 < t.b ∧ 0 ≤ r.c*t.b-r.b*t.c ∧
    (if d then r.a*t.b-r.b*t.a < 0 else 0 < r.a*t.b-r.b*t.a)

instance (r t : Form) (d : Bool) : Decidable (Exclude r t d) := by unfold Exclude;infer_instance

def ValidPair (i : Label) (u : Payload) (p : Label × Label) (d : Bool) :=
  p.1 ≠ i ∧ p.2 ≠ i ∧ Exclude (test i u p.1) (test i u p.2) d

instance (i : Label) (u : Payload) (p : Label × Label) (d : Bool) :
    Decidable (ValidPair i u p d) := by unfold ValidPair;infer_instance

set_option maxRecDepth 8000 in
set_option maxHeartbeats 1600000 in
theorem directions : ∀ (e : Arc) (b d : Bool), fixed (bucket e b) = some d →
    ValidPair (tip e b) (bucket e b) (pick e b) d := by decide +kernel

theorem horizontal {r t : Form} (p : Exclude r t d) (l : value r x < 0)
    (h : value t x < 0) : OnSide x d := by
  obtain ⟨lo,hi,k,a⟩ := p
  have v : ((r.a*t.b-r.b*t.a:ℤ):ℝ)*x.1 + ((r.c*t.b-r.b*t.c:ℤ):ℝ) < 0 := by
    have A := mul_neg_of_neg_of_pos l (show (0:ℝ) < t.b by exact_mod_cast hi)
    have B := mul_pos_of_neg_of_neg h (show (r.b:ℝ) < 0 by exact_mod_cast lo)
    unfold value at A B
    push_cast
    linarith
  have g : ((r.a*t.b-r.b*t.a:ℤ):ℝ)*x.1 < 0 :=
    lt_of_le_of_lt (le_add_of_nonneg_right (by exact_mod_cast k)) v
  cases d
  · have m : (0:ℝ) < ((r.a*t.b-r.b*t.a:ℤ):ℝ) := by simp only [Bool.false_eq_true,↓reduceIte] at a;exact_mod_cast a
    exact neg_of_mul_neg_right g m.le
  have m : ((r.a*t.b-r.b*t.a:ℤ):ℝ) < 0 := by simp only [↓reduceIte] at a;exact_mod_cast a
  exact pos_of_mul_neg_right g m.le

theorem forced (g : Region (tip e b) (bucket e b) x)
    (h : fixed (bucket e b) = some d) : OnSide x d := by
  obtain ⟨k,t,l⟩ := directions e b d h
  exact horizontal l (region_iff.mp g _ k) (region_iff.mp g _ t)

end
end EpsNets3D.Transversals.Records.Assign
