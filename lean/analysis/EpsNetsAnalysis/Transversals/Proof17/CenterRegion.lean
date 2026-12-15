module

public import EpsNetsAnalysis.Transversals.Proof17.Balanced

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}

abbrev Center := ℝ × ℝ

def distance2 (i : Label) (x : Center) := (x.1-(site i).x)^2 + (x.2-(site i).y)^2

/-- 参照圆经过 i，其余标签不允许恰落在圆周上。 -/
def Region (i : Label) (u : Payload) (x : Center) :=
  ∀ j : Label, j ≠ i → if has u j then distance2 j x < distance2 i x
    else distance2 i x < distance2 j x

def OnSide (x : Center) (d : Bool) := if d then 0 < x.1 else x.1 < 0

/-- 同一个六元集可能由不同的有向边产生。 -/
def Possible (u : Payload) (d : Bool) := ∃ e b x,
  bucket e b = u ∧ Region (tip e b) u x ∧ OnSide x d

structure Form where
  a : ℤ
  b : ℤ
  c : ℤ

def raw (i j : Label) : Form :=
  let p := site i
  let q := site j
  ⟨2*(p.x-q.x),2*(p.y-q.y),q.x^2+q.y^2-(p.x^2+p.y^2)⟩

def value (l : Form) (x : Center) : ℝ := l.a*x.1 + l.b*x.2 + l.c

def test (i : Label) (u : Payload) (j : Label) : Form :=
  if has u j then raw i j else raw j i

theorem linear (i j : Label) (x : Center) :
    value (raw i j) x = distance2 j x - distance2 i x := by
  simp only [value,raw,distance2]
  push_cast;ring

theorem region_iff {x : Center} : Region i u x ↔ ∀ j, j ≠ i → value (test i u j) x < 0 := by
  unfold Region
  refine forall_congr' fun j => imp_congr_right fun _ => ?_
  by_cases h : has u j <;> simp [test,h,linear,sub_neg]

end
end EpsNets3D.Transversals.Records.Assign
