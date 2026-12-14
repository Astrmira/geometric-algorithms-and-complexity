module

public import EpsNetsAnalysis.Transversals.Remaining.RecordMoment

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def terminal (t n j : ℕ) : ℝ :=
  let z := ((n-j:ℕ):ℝ)/n
  2/(((t:ℝ)+1)*(t+2)*(t+3))*z^(t+3)*(1-(t:ℝ)*z/(t+4))
def terminalCode (t n j : ℕ) :=
  let z := frac (n-j) n
  frac 2 ((t+1)*(t+2)*(t+3))*z^(t+3)*(cn 1-cn t*z*frac 1 (t+4))

def tentPoint (t n j : ℕ) (z : ℝ) :=
  atom t n j z (1-gate j (n*z)) (gate (j+1) (n*z))

def numerator (t n j : ℕ) (x : ℝ) :=
  (n:ℝ)^2*(terminal t n (j-1)+terminal t n (j+1)-2*terminal t n j) +
    tentPoint t n j x + tentPoint t n j (1-x)

def numeratorCode (t n j i : ℕ) :=
  let z := direct n i
  let w := reverse n i
  cn (n^2) * (terminalCode t n (j-1)+terminalCode t n (j+1)-cn 2*terminalCode t n j) +
    atomCode t n j z w (cn 1-gateX j i) (gateX (j+1) i) +
    atomCode t n j w z (cn 1-gateY j n i) (gateY (j+1) n i)

@[simp] theorem terminal_val (t n j : ℕ) (x : ℝ) :
    (terminalCode t n j).val x = terminal t n j := by
  simp only [terminalCode,terminal,val_mul,val_sub,val_frac,val_const,val_pow,
    Nat.cast_mul,Nat.cast_add,Nat.cast_one,Nat.cast_ofNat]; ring

theorem numerator_val (t n j i : ℕ) (hi : i < n) (x : ℝ) (l : 0 ≤ x) (r : x ≤ 1) :
    (numeratorCode t n j i).val x = numerator t n j (((i:ℝ)+x)/n) := by
  have w : (reverse n i).val x = 1-(direct n i).val x := by
    rw [val_reverse _ _ hi,val_direct]
  have z : (direct n i).val x = 1-(reverse n i).val x := by linarith
  unfold numeratorCode
  simp only [val_add,val_sub,val_mul,terminal_val,val_const,
    atom_val _ _ _ _ _ _ _ _ w,atom_val _ _ _ _ _ _ _ _ z,
    gateX_val _ n i hi x l r,gateY_val _ n i hi x l r,
    val_direct,val_reverse _ _ hi,Nat.cast_pow,Nat.cast_one,Nat.cast_ofNat]
  rfl

end
end EpsNets3D.Transversals.Records
