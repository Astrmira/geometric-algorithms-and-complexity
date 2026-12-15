module

public import EpsNetsAnalysis.Transversals.Proof19.ShortDual

@[expose] public section
namespace EpsNets3D.Transversals.Hard.SparseCode
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Packing
variable {n k m t τ d : ℕ} {G : List (List ℕ)}

def test (k τ t m z : ℕ) :=
  decide (4*k*m ≤ 4*z+5*m) && (decide (m ≤ τ) || decide (2*k*m+2*t < 2*z+3*m))

def traverse (p : ℕ → ℕ → Bool) : List (List ℕ) → ℕ → List ℕ → Bool
  | [], m, V => p m V.dedup.length
  | r::G, m, V => traverse p G m V && traverse p G (m+1) (r++V)

def visit (k τ t : ℕ) := traverse (test k τ t)

def unionRows (A : Finset (List ℕ)) := A.biUnion List.toFinset

variable {A : Finset (List ℕ)} {V : List ℕ}

theorem certificates {p : ℕ → ℕ → Bool} (a : traverse p G m V = true) (b : A ⊆ G.toFinset) :
    p (m+A.card) (V.toFinset ∪ unionRows A).card = true := by
  induction G generalizing m A V with
  | nil =>
    have z : A = ∅ := by simpa using b
    rw [traverse] at a
    rw [←List.toFinset_card_of_nodup (List.nodup_dedup V),List.toFinset_dedup] at a
    simpa [z,unionRows] using a
  | cons r G ih =>
    rw [traverse,Bool.and_eq_true] at a
    rw [List.toFinset_cons] at b
    by_cases h : r ∈ A
    · have u : A.erase r ⊆ G.toFinset := by
        intro i l
        exact (mem_insert.mp (b (mem_of_mem_erase l))).resolve_left (ne_of_mem_erase l)
      have j := ih a.2 u
      rw [List.toFinset_append,show m+1+(A.erase r).card = m+A.card by
        rw [card_erase_of_mem h];have := card_pos.mpr ⟨r,h⟩;omega] at j
      have y : unionRows A = r.toFinset ∪ unionRows (A.erase r) := by
        unfold unionRows
        conv_lhs => rw [←insert_erase h,biUnion_insert]
      rw [y,← union_assoc,union_comm V.toFinset]
      exact j
    apply ih a.1
    intro i l
    exact (mem_insert.mp (b l)).resolve_left (fun e => h (e ▸ l))

theorem tested (a : visit k τ t G m V = true) (b : A ⊆ G.toFinset) :
    Wide k τ t (m+A.card) (V.toFinset ∪ unionRows A).card := by
  simpa [Wide,test] using certificates a b

end
end EpsNets3D.Transversals.Hard.SparseCode
