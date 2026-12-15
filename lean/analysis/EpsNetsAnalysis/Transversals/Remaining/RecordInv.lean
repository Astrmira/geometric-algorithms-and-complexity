module

public import EpsNetsAnalysis.Transversals.Remaining.RecordPiece

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def lead (p : Piece) := p.code 0
def invCode (p : Piece) := frac (lead p).m ((lead p).p - (lead p).n)
def isPos (p : Piece) := decide ((lead p).n < (lead p).p)

theorem hom_cast (d : ℕ) (a : Coef) :
    ↑(hom d a 0 (1:ℕ)) = hom d a 0 (1:ℝ) := by
  simp [hom]

theorem lead_eq (p : Piece) : ((lead p).p:ℝ)-(lead p).n = (lead p).m * p.val 0 := by
  obtain ⟨_,a,b,r,s,_,w⟩ := p.valid 0
  unfold lead
  rw [← r,← s,hom_cast,hom_cast]
  simpa using w 0

theorem lead_pos (p : Piece) : 0 < ((lead p).m:ℝ) := by
  exact_mod_cast (p.valid 0).1

theorem isPos_iff (p : Piece) : isPos p = true ↔ 0 < p.val 0 := by
  unfold isPos
  rw [decide_eq_true_eq,← Nat.cast_lt (α:=ℝ),← sub_pos,lead_eq,mul_pos_iff_of_pos_left (lead_pos p)]

theorem inv_val (p : Piece) (u : isPos p = true) (x : ℝ) :
    (invCode p).val x = 1 / p.val 0 := by
  have h := (isPos_iff p).mp u
  have b := lead_pos p
  rw [isPos,decide_eq_true_eq] at u
  rw [invCode,val_frac,Nat.cast_sub u.le,lead_eq]
  field_simp

end
end EpsNets3D.Transversals.Records
