module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenLex
public import EpsNetsAnalysis.Transversals.Remaining.ElevenPast
public import EpsNetsAnalysis.Transversals.Remaining.ElevenTriples
public import EpsNetsAnalysis.Transversals.Remaining.ElevenRadon
public import EpsNetsAnalysis.Transversals.Remaining.ElevenSides

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

open Resolution
def Miss (w : Assignment) (c : ℕ) := ¬Holds w c

theorem row_close (w : Assignment) (c : ℕ) (f : Miss w c → False) : Holds w c :=
  Classical.byContradiction f

theorem miss_pos (w : Assignment) (c k : ℕ) (h : c.testBit (2*k) = true) (r : Miss w c) :
    ¬w k := fun e => r ⟨k,.inl ⟨h,e⟩⟩

theorem miss_neg (w : Assignment) (c k : ℕ) (h : c.testBit (2*k+1) = true) (r : Miss w c) :
    w k := by
  by_contra e
  exact r ⟨k,.inr ⟨h,e⟩⟩

theorem contrad (P : Prop) (no : ¬P) (yes : P) : False := no yes

-- 数值边界只依靠定义等式归约。
theorem lt_closed (i j : ℕ) (h : decide (i < j) = true) : i < j := of_decide_eq_true h
theorem le_closed (i j : ℕ) (h : decide (i ≤ j) = true) : i ≤ j := of_decide_eq_true h
theorem shape_closed (B : ℕ) (h : ((weight B 11 == 2) || (weight B 11 == 3)) = true) :
    weight B 11 = 2 ∨ weight B 11 = 3 := by simpa using h
theorem adjacent_closed (m i j : ℕ)
    (h : ((j == i+1) || (i == j+1) || ((i == 0) && (j+1 == m)) ||
      ((j == 0) && (i+1 == m))) = true) : Near m i j := by
  simp only [Bool.or_eq_true,Bool.and_eq_true,beq_iff_eq] at h
  unfold Near;tauto

def decodeAt (pieces : ℕ → ℕ) (i : ℕ) : ℕ :=
  Nat.land (Nat.shiftRight (pieces (Nat.shiftRight i 7)) (Nat.mul 24 (Nat.land i 127))) 16777215

def wordFrom (v k : ℕ) : ℕ := Nat.land (Nat.shiftRight v (Nat.mul k 11)) 2047

end
end EpsNets3D.Transversals.Eleven
