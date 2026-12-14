module

public import EpsNetsAnalysis.Transversals.Remaining.RecordRead
public import EpsNetsAnalysis.Transversals.Remaining.RecordSpeed

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

structure Piece where
  code : ℕ → Signal
  val : ℝ → ℝ
  valid : ∀ B, Signal.Good B (code B) val

def frac (a m : ℕ) : Piece where
  code _ := if m = 0 then .num 0 1 else .num a m
  val _ := (a:ℝ)/m
  valid B := by
    split
    · next h => simpa [h] using Signal.num_ok B 0 1 (by decide)
    · next h => exact Signal.num_ok B a m (Nat.pos_of_ne_zero h)

def seg (a b m : ℕ) : Piece where
  code B := if m = 0 then .num 0 1 else .seg B a b m
  val x := ((a:ℝ)*(1-x)+b*x)/m
  valid B := by
    split
    · next h => simpa [h] using Signal.num_ok B 0 1 (by decide)
    · next h => exact Signal.seg_ok B a b m (Nat.pos_of_ne_zero h)

def cn (a : ℕ) := frac a 1

instance : Neg Piece := ⟨fun p =>
  ⟨fun B => (p.code B).minus,fun x => -p.val x,fun B => (p.valid B).minus⟩⟩
instance : Add Piece := ⟨fun p q =>
  ⟨fun B => Signal.add B (p.code B) (q.code B),fun x => p.val x+q.val x,
    fun B => (p.valid B).add (q.valid B)⟩⟩
instance : Mul Piece := ⟨fun p q =>
  ⟨fun B => (p.code B).times (q.code B),fun x => p.val x*q.val x,
    fun B => (p.valid B).times (q.valid B)⟩⟩
instance : Sub Piece := ⟨fun p q => p + -q⟩
instance : Pow Piece ℕ := ⟨fun p k =>
  ⟨fun B => (p.code B).fast k,fun x => p.val x ^ k,fun B => by
    rw [Signal.fast_eq]
    exact (p.valid B).pow k⟩⟩

@[simp] theorem val_const (x : ℝ) (n : ℕ) : (cn n).val x = n := by
  simp [cn,frac]
@[simp] theorem val_frac (x : ℝ) (a m : ℕ) : (frac a m).val x = (a:ℝ)/m := rfl
@[simp] theorem val_seg (x : ℝ) (a b m : ℕ) :
    (seg a b m).val x = ((a:ℝ)*(1-x)+b*x)/m := rfl
@[simp] theorem val_add (x : ℝ) (p q : Piece) : (p+q).val x = p.val x + q.val x := rfl
@[simp] theorem val_sub (x : ℝ) (p q : Piece) : (p-q).val x = p.val x - q.val x := by
  change _ + -_ = _
  rw [sub_eq_add_neg]
@[simp] theorem val_neg (x : ℝ) (p : Piece) : (-p).val x = -p.val x := rfl
@[simp] theorem val_mul (x : ℝ) (p q : Piece) : (p*q).val x = p.val x * q.val x := rfl
@[simp] theorem val_pow (x : ℝ) (p : Piece) (n : ℕ) : (p^n).val x = p.val x ^ n := rfl

def calcSum {ι : Type} (L : List ι) (f : ι → Piece) : Piece :=
  L.foldr (fun i p => f i+p) (cn 0)

@[simp] theorem val_sum {ι : Type} (L : List ι) (f : ι → Piece) (x : ℝ) :
    (calcSum L f).val x = (L.map (fun i => (f i).val x)).sum := by
  unfold calcSum
  induction L with
  | nil => simp
  | cons i l ih => simp [ih]

end
end EpsNets3D.Transversals.Records
