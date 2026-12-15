module

public import EpsNetsAnalysis.Transversals.Proof17.CountChoices

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}

abbrev Entry := Payload × ℕ
abbrev Weights := List Entry

def Present (f : Choice) (u : Payload) := ∃ e, bucket e (f e) = u

def Compatible (f : Choice) (w : Weights) := ∀ x ∈ w, Present f x.1

def allBits := 2^allRows.rows - 1

def edgeMask (u : Payload) (e : Arc) : ℕ :=
  (if bucket e false = u then allBits ^^^ allRows.bit e else 0) |||
    (if bucket e true = u then allRows.bit e else 0)

def anyOf {α : Type} (m : α → ℕ) (l : List α) := l.foldr (fun a r => m a ||| r) 0

def supported (u : Payload) := anyOf (edgeMask u) order

def available (w : Weights) := w.foldr (fun x n => supported x.1 &&& n) allBits

theorem one_bit (h : k < allRows.rows) : allBits.testBit k = true := by
  simp [allBits,Nat.testBit_two_pow_sub_one,h]

theorem edge_bit (h : k < allRows.rows) :
    (edgeMask u e).testBit k = true ↔ bucket e (read allRows k e) = u := by
  unfold edgeMask read
  cases c : (allRows.bit e).testBit k <;> split_ifs <;>
    simp_all [Nat.testBit_or,Nat.testBit_xor,one_bit h]

theorem any_bit {α : Type} {m : α → ℕ} {l : List α} :
    (anyOf m l).testBit k = true ↔ ∃ a ∈ l, (m a).testBit k = true := by
  induction l with
  | nil => simp [anyOf]
  | cons a t ih =>
    change (m a ||| anyOf m t).testBit k = true ↔ _
    simp [Nat.testBit_or,ih]

theorem hit_bit (h : k < allRows.rows) :
    (supported u).testBit k = true ↔ Present (read allRows k) u := by
  simp [supported,any_bit,enumerated,edge_bit h,Present]

theorem row_bit (h : k < allRows.rows) {w : Weights} :
    (available w).testBit k = true ↔ Compatible (read allRows k) w := by
  induction w with
  | nil => simp [available,one_bit h,Compatible]
  | cons x t ih =>
    change (supported x.1 &&& available t).testBit k = true ↔ _
    rw [Nat.testBit_and,Bool.and_eq_true,ih,hit_bit h]
    simp [Compatible]

theorem completeness {rows : List Weights} (p : anyOf available rows = allBits)
    (h : Admitted f) : ∃ w ∈ rows, Compatible f w := by
  obtain ⟨k,⟨z,rfl⟩,_⟩ := encoded h
  have t : (anyOf available rows).testBit k = true := p.symm ▸ one_bit z
  simpa [any_bit,row_bit z] using t

end
end EpsNets3D.Transversals.Records.Assign
