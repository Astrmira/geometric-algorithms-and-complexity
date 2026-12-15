module

public import EpsNetsAnalysis.Transversals.Lattice.Cells

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell
variable {J : Type}

/-- 普通点有两条用于计费的行，两条指定边分别命中本点的所有行。 -/
structure Dot (a b : J) where
  rows : Finset (Finset J)
  left : Finset J
  right : Finset J
  hl : left ∈ rows
  hr : right ∈ rows
  all : ∀ r ∈ rows, a ∈ r ∧ b ∈ r

namespace Dot

variable {a b : J}

def extra (a b : J) (r : Finset J) (j : J) : ℝ :=
  if j ∈ r ∧ j ≠ a ∧ j ≠ b then 1 else 0

def cell (X : Dot a b) : Cell J where
  rows := X.rows
  price j := (extra a b X.left j + extra a b X.right j) / 2

theorem nonneg (a b : J) (r : Finset J) (j : J) : 0 ≤ extra a b r j := by
  unfold extra
  split <;> norm_num

theorem side {r S : Finset J} (h : ∃ j ∈ r, j ∈ S) :
    1 ≤ Cell.val S a + Cell.val S b + ∑ j ∈ S, extra a b r j := by
  obtain ⟨j,hj,m⟩ := h
  have pa := val_nonneg S a
  have pb := val_nonneg S b
  have pr := sum_nonneg (s := S) (fun i _ => nonneg a b r i)
  by_cases ea : j = a
  · subst j
    have q : Cell.val S a = 1 := ite_eq_left m
    linarith
  by_cases eb : j = b
  · subst j
    have q : Cell.val S b = 1 := ite_eq_left m
    linarith
  have q := single_le_sum (f := extra a b r) (fun i _ => nonneg a b r i) m
  rw [show extra a b r j = 1 from ite_eq_left ⟨hj,ea,eb⟩] at q
  linarith

theorem read (X : Dot a b) {S : Finset J} (h : Hit X.cell.rows S) :
    Track.Ordinary (Cell.val S a) (Cell.val S b) (X.cell.pay S) := by
  refine ⟨?_, _, _, side (h _ X.hl), side (h _ X.hr), ?_⟩
  · exact sum_nonneg fun i _ => div_nonneg (add_nonneg (nonneg _ _ _ _) (nonneg _ _ _ _))
      (by norm_num)
  simp only [Cell.pay,cell,← sum_div,sum_add_distrib]
  linarith

theorem write (X : Dot a b) {U : Finset J} (h : a ∈ U ∨ b ∈ U) : Hit X.cell.rows U := by
  intro r m
  rcases h with h|h
  · exact ⟨a,(X.all r m).1,h⟩
  · exact ⟨b,(X.all r m).2,h⟩

end Dot

end
end EpsNets3D.Transversals.Lattice
