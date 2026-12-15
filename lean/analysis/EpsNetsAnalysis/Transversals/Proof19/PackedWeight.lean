module

public import EpsNetsAnalysis.Transversals.Proof19.PackedVectors

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Packing
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {n i j t a h : ℕ} {S : Finset ℕ} {e : List ℕ} {G : List (List ℕ)}

def column : ℕ → ℕ → ℕ
  | 0, _ => 0
  | n+1, i => if n=i then tile n 0 (ones n) else
      let c := column n i
      tile n c c

theorem lit (h : i < n) (s : i ∈ S) :
    (column n i).testBit (encode S n) = true := by
  induction n with
  | zero => omega
  | succ n ih =>
    rw [column,encode]
    by_cases u : n=i
    · subst i
      rw [ite_eq_left s,ite_eq_left rfl]
      exact right (full ..) _
    rw [ite_eq_right u]
    split
    · exact right (ih (by omega)) _
    exact left (ih (by omega)) _

def sparse : ℕ → ℕ → ℕ
  | 0, _ => 1
  | n+1, t => if n+1 ≤ t then ones (n+1)
    else tile n (sparse n t) (if t=0 then 0 else sparse n (t-1))

theorem cheap (a : small S n ≤ t) :
    (sparse n t).testBit (encode S n) = true := by
  induction n generalizing t with
  | zero => rw [sparse,encode];decide
  | succ n ih =>
    rw [sparse]
    split
    · exact full ..
    rw [count_insert] at a
    rw [encode]
    by_cases h : n ∈ S
    · rw [ite_eq_left h] at a
      rw [ite_eq_left h,ite_eq_right (show t ≠ 0 by omega)]
      exact right (ih (by omega)) _
    rw [ite_eq_right h] at a
    rw [ite_eq_right h]
    exact left (ih a) _

end
end EpsNets3D.Transversals.Hard.Packing
