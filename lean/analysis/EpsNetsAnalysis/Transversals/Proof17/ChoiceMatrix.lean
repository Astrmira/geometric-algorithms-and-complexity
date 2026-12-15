module

public import EpsNetsAnalysis.Transversals.Proof17.CapacityTransfer

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}

/-- 每行是一种指派。每列只用一个任意精度自然数，低位在前。 -/
structure Matrix where
  rows : ℕ
  bit : Arc → ℕ

def blank : Matrix := ⟨0,fun _ => 0⟩
def unitRow : Matrix := ⟨1,fun _ => 0⟩

def paste (e : Arc) (A B : Matrix) : Matrix :=
  ⟨A.rows+B.rows,fun a =>
    if a = e then (2^B.rows-1) <<< A.rows
    else (A.bit a &&& (2^A.rows-1)) ||| (B.bit a <<< A.rows)⟩

/-- 先归约剩余容量的编码，再递归读取相同状态。 -/
def branch (L : List Arc) (rec : ℕ → Matrix) (s : ℕ) (i : Label) : Matrix :=
  if charge s i < 2 then Nat.casesOn (next L s i + 1) blank rec else blank

def diagram : List Arc → ℕ → Matrix
  | [],_ => unitRow
  | e::L,s => paste e (branch L (diagram L) s (tip e false))
     (branch L (diagram L) s (tip e true))

def read (A : Matrix) (k : ℕ) : Choice := fun e => (A.bit e).testBit k

def Matches (L : List Arc) (A : Matrix) (f : Choice) (k : ℕ) :=
  k < A.rows ∧ ∀ e ∈ L, read A k e = f e

variable {A B : Matrix} {k : ℕ}

theorem first (h : k < A.rows) (a : Arc) :
    read (paste e A B) k a = if a = e then false else read A k a := by
  by_cases t : a = e <;>
    simp [read,paste,t,Nat.testBit_or,Nat.testBit_shiftLeft,
      Nat.testBit_two_pow_sub_one,h,not_le.mpr h]

theorem last (h : k < B.rows) (a : Arc) :
    read (paste e A B) (A.rows+k) a = if a = e then true else read B k a := by
  by_cases t : a = e <;>
    simp [read,paste,t,Nat.testBit_or,Nat.testBit_shiftLeft,
      Nat.testBit_two_pow_sub_one,h]

end
end EpsNets3D.Transversals.Records.Assign
