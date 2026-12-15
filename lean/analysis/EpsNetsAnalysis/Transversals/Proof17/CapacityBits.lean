module

public import EpsNetsAnalysis.Transversals.Proof17.ArcOrientation

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}

/-- 每个端点用相邻两位依次记录一次、两次。 -/
def charge (s : ℕ) (i : Label) : ℕ :=
  if s.testBit (2*i.val+1) then 2 else if s.testBit (2*i.val) then 1 else 0

def opened (i : Label) : ℕ := 2^(2*i.val) ||| 2^(2*i.val+1)

def live : List Arc → ℕ
  | [] => 0
  | e::t => opened (tip e false) ||| opened (tip e true) ||| live t

def bump (s : ℕ) (i : Label) : ℕ :=
  s ||| (if s.testBit (2*i.val) then 2^(2*i.val+1) else 2^(2*i.val))

def next (L : List Arc) (s : ℕ) (i : Label) : ℕ := bump s i &&& live L

theorem at_most (s : ℕ) (i : Label) : charge s i ≤ 2 := by
  unfold charge;split_ifs <;> omega

theorem bump_one (h : charge s i < 2) (j : Label) :
    charge (bump s i) j = charge s j + if i = j then 1 else 0 := by
  by_cases e : i = j
  · subst j
    simp only [charge,bump] at *
    split_ifs at h <;> simp_all [Nat.testBit_or]
  have k : i.val ≠ j.val := fun h => e (Fin.ext h)
  have b : 2*i.val ≠ 2*j.val+1 := by omega
  have c : 2*i.val+1 ≠ 2*j.val := by omega
  have d : 2*i.val ≠ 2*j.val := by omega
  by_cases l : s.testBit (2*i.val) <;>
    simp [charge,bump,l,Nat.testBit_or,b,c,d,e]

theorem keep (h : e ∈ L) (b : Bool) :
    (live L).testBit (2*(tip e b).val) = true ∧
    (live L).testBit (2*(tip e b).val+1) = true := by
  induction L with
  | nil => simp at h
  | cons x xs ih =>
    obtain rfl|t := List.mem_cons.mp h
    · cases b <;> simp [live,opened,Nat.testBit_or,Nat.testBit_two_pow]
    simp [live,Nat.testBit_or,(ih t).1,(ih t).2]

theorem next_keeps (h : e ∈ L) (b : Bool) :
    charge (next L s i) (tip e b) = charge (bump s i) (tip e b) := by
  simp [charge,next,Nat.testBit_and,(keep h b).1,(keep h b).2]

end
end EpsNets3D.Transversals.Records.Assign
