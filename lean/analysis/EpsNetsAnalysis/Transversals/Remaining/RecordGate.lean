module

public import EpsNetsAnalysis.Transversals.Remaining.RecordGrid

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def gate (j : ℕ) (y : ℝ) := min 1 (max 0 ((j:ℝ)-y))
def windowCode (j i : ℕ) (u : Piece) : Piece :=
  if i < j then if i+1 = j then cn 1-u else cn 1 else cn 0

theorem windowCode_val (j i : ℕ) (u : Piece) (x : ℝ)
    (l : 0 ≤ u.val x) (r : u.val x ≤ 1) :
    (windowCode j i u).val x = gate j ((i:ℝ)+u.val x) := by
  unfold windowCode gate
  split
  · split
    · next e =>
      subst j
      push_cast
      rw [val_sub,val_const]
      push_cast
      rw [max_eq_right (by linarith),min_eq_right (by linarith)]
      ring
    · next h e =>
      have b : (i:ℝ)+2 ≤ j := by exact_mod_cast (show i+2 ≤ j by omega)
      rw [val_const,Nat.cast_one,max_eq_right (by linarith),min_eq_left (by linarith)]
  · next h =>
    have b : (j:ℝ) ≤ i := by exact_mod_cast (le_of_not_gt h)
    rw [val_const,Nat.cast_zero,max_eq_left (by linarith),min_eq_right (by norm_num)]

def gateX (j i : ℕ) := windowCode j i (seg 0 1 1)
def gateY (j n i : ℕ) := windowCode j (n-(i+1)) (seg 1 0 1)

theorem gateX_val (j n i : ℕ) (hi : i < n) (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (gateX j i).val x = gate j (n*(((i:ℝ)+x)/n)) := by
  have hn : 0 < (n:ℝ) := by exact_mod_cast (show 0 < n by omega)
  unfold gateX
  rw [windowCode_val j i _ _ (by simpa) (by simpa)]
  have w : (n:ℝ)*((i+x)/n) = i+x := by field_simp
  simp [w]

theorem gateY_val (j n i : ℕ) (hi : i < n) (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (gateY j n i).val x = gate j (n*(1-((i:ℝ)+x)/n)) := by
  have hn : 0 < (n:ℝ) := by exact_mod_cast (show 0 < n by omega)
  unfold gateY
  rw [windowCode_val _ _ _ _ (by simpa) (by simp;linarith)]
  rw [Nat.cast_sub hi,Nat.cast_succ,val_seg]
  congr 1
  push_cast
  field_simp
  ring

end
end EpsNets3D.Transversals.Records
