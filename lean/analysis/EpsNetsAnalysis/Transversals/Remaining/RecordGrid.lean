module

public import EpsNetsAnalysis.Transversals.Remaining.RecordPiece

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def certify (B d : ℕ) (p : Piece) := ((p.code B).fill B d).pass B d

theorem certify_sound {B d : ℕ} {p : Piece} (u : certify B d p = true) (b : ℝ) :
    ∃ c : ℕ → ℝ, (∀ i ≤ d, c i ≤ b) ∧ ∀ x, p.val x + b = value d c x := by
  have v := (p.valid B).align d
  unfold certify at u
  rw [Signal.fill_eq] at u
  exact v.read u b

def batch (B n d : ℕ) (F : ℕ → Piece) :=
  (List.range (n/2)).all fun i => certify B d (F i)

theorem batch_sound {B n d : ℕ} {F : ℕ → Piece} {Y : ℝ → ℝ} {b : ℝ}
    (p : 0 < n) (q : 2*(n/2) = n) (u : batch B n d F = true)
    (e : ∀ i : ℕ, i < n/2 → ∀ x : ℝ, 0 ≤ x → x ≤ 1 →
      Y ((i+x)/n) = (F i).val x + b) : Grid n d Y b := by
  refine ⟨p,q,fun i h => ?_⟩
  obtain ⟨c,a,z⟩ := certify_sound (List.all_eq_true.mp u i (List.mem_range.mpr h)) b
  exact ⟨c,a,fun x l r => (e i h x l r).trans (z x)⟩

def direct (n i : ℕ) := seg i (i+1) n
def reverse (n i : ℕ) := seg (n-i) (n-(i+1)) n

theorem val_direct (n i : ℕ) (x : ℝ) : (direct n i).val x = ((i:ℝ)+x)/n := by
  simp only [direct,val_seg,Nat.cast_add,Nat.cast_one];ring
theorem val_reverse (n i : ℕ) (h : i < n) (x : ℝ) :
    (reverse n i).val x = 1 - ((i:ℝ)+x)/n := by
  have hn : 0 < (n:ℝ) := by exact_mod_cast (show 0 < n by omega)
  simp only [reverse,val_seg,Nat.cast_sub (show i+1 ≤ n from h),Nat.cast_sub (show i ≤ n by omega),
    Nat.cast_add,Nat.cast_one]
  field_simp;ring

end
end EpsNets3D.Transversals.Records
