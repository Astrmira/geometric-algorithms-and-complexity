module

public import EpsNetsAnalysis.Transversals.Proof19.FiveCover

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Packing
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {n i j t a h : ℕ} {S : Finset ℕ} {e : List ℕ} {G : List (List ℕ)}

def width (n : ℕ) := 1 <<< n
def ones (n : ℕ) := width (width n) - 1

def encode (S : Finset ℕ) : ℕ → ℕ
  | 0 => 0
  | n+1 => if n ∈ S then width n + encode S n else encode S n

def small (S : Finset ℕ) (n : ℕ) := (range n ∩ S).card

def tile (n l r : ℕ) := l ||| (r <<< width n)

theorem bits (n : ℕ) : width n = 2^n := by simp [width,Nat.shiftLeft_eq]

theorem double (n : ℕ) : width (n+1) = width n + width n := by rw [bits,bits,pow_succ];omega

theorem limit (S : Finset ℕ) (n : ℕ) : encode S n < width n := by
  induction n with
  | zero => simp [encode,bits]
  | succ n ih =>
    rw [encode,double]
    split <;> omega

theorem left {l r : ℕ} (b : l.testBit a = true) (n : ℕ) :
    (tile n l r).testBit a = true := by simp [tile,Nat.testBit_or,b]

theorem right {l r : ℕ} (b : r.testBit a = true) (n : ℕ) :
    (tile n l r).testBit (width n+a) = true := by
  simp [tile,Nat.testBit_or,Nat.testBit_shiftLeft,b]

theorem full (S : Finset ℕ) (n : ℕ) : (ones n).testBit (encode S n) = true := by
  rw [ones,bits (width n),Nat.testBit_two_pow_sub_one]
  exact decide_eq_true (limit ..)

theorem count_insert (S : Finset ℕ) (n : ℕ) :
    small S (n+1) = if n ∈ S then small S n + 1 else small S n := by
  unfold small
  rw [range_add_one]
  by_cases b : n ∈ S
  · rw [ite_eq_left b]
    rw [show insert n (range n) ∩ S = insert n (range n ∩ S) by ext; simp;grind,
      card_insert_of_notMem (by simp)]
  rw [ite_eq_right b]
  congr 1
  ext; simp;grind

end
end EpsNets3D.Transversals.Hard.Packing
