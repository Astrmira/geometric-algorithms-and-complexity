module

public import EpsNetsAnalysis.Transversals.Window16.Effective

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}


def tiles (r D : ℕ) := D/(8*r^2)+1
def blocks (r D : ℕ) := (r-1)*tiles r D
def extent (r D : ℕ) := 8*r*tiles r D
def components (r D : ℕ) := blocks r D * (4*r)
def pairs (r D : ℕ) := D/(8*r)

theorem extent_eq (r D : ℕ) :
    (r-1)*extent r D = 2*components r D := by
  unfold extent components blocks
  ring

theorem padded (p : 0 < r) : D ≤ r*extent r D ∧ r*extent r D ≤ D+8*r^2 := by
  let z := 8*r^2
  have q : 0 < z := by unfold z;positivity
  have a : r*extent r D = z*(D/z)+z := by unfold extent tiles z;ring
  rw [a]
  have k := Nat.div_add_mod D z
  have l := Nat.mod_lt D q
  unfold z at *
  omega

theorem large_room (p : 2 ≤ r) (g : 64*r^3 ≤ D) :
    64*r^2 ≤ extent r D ∧ 4*r ≤ D ∧ 6 ≤ D ∧ r*extent r D ≤ 2*D := by
  have v : 0 < r := by omega
  have a : 4 ≤ r^2 := by nlinarith
  have i : r^2 ≤ r^3 := Nat.pow_le_pow_right v (by decide)
  have t : r ≤ r^2 := by nlinarith
  obtain ⟨b,e⟩ := padded (D:=D) v
  refine ⟨Nat.le_of_mul_le_mul_left ?_ v,by omega,by omega,by omega⟩
  exact le_trans (by ring_nf;exact le_rfl : r*(64*r^2) ≤ 64*r^3) (g.trans b)

theorem room (p : 2 ≤ r) (g : 64*r^3 ≤ D) :
    2*pairs r D + blocks r D*(2*(4*r)+2)+8 ≤ D := by
  have v : 0 < r := by omega
  obtain ⟨i,_,_,_⟩ := large_room p g
  obtain ⟨l,h⟩ := padded (D:=D) v
  have a : r*extent r D = 2*components r D + extent r D := by
    rw [←extent_eq,←Nat.succ_mul, show (r-1).succ=r by omega]
  have b : 8*blocks r D ≤ extent r D := by
    unfold blocks extent
    rw [←mul_assoc]
    exact Nat.mul_le_mul_right _ (Nat.mul_le_mul_left _ (Nat.sub_le ..))
  have t : 8*pairs r D ≤ extent r D := by
    apply Nat.le_of_mul_le_mul_left _ v
    rw [←mul_assoc,mul_comm r 8]
    exact (Nat.mul_div_le D (8*r)).trans l
  have e : blocks r D*(2*(4*r)+2) = 2*components r D + 2*blocks r D := by
    unfold components
    ring
  have q : 4 ≤ r^2 := by nlinarith
  omega

theorem used (p : 2 ≤ r) (g : 64*r^3 ≤ D) :
    (r-1)*extent r D ≤ D := by
  have c := room p g
  rw [extent_eq]
  unfold components
  rw [mul_left_comm]
  exact (Nat.mul_le_mul_left _ (Nat.le_add_right _ 2)).trans (by omega)

theorem enough_pairs (p : 2 ≤ r) (g : 64*r^3 ≤ D) :
    D ≤ 16*r*pairs r D := by
  have c : r ≤ r^3 := Nat.le_self_pow (by decide) r
  have a : 0 < 8*r := by omega
  have b := Nat.div_add_mod D (8*r)
  have t := Nat.mod_lt D a
  rw [show 16*r*pairs r D=2*(8*r*(D/(8*r))) by unfold pairs;ring]
  omega

theorem principal (v : 0 < r) (z : 1 ≤ ξ*r) :
    (1-ξ)*((D:ℝ)/2) ≤ components r D := by
  have a := Nat.mul_le_mul_left (r-1) (padded (D:=D) v).1
  rw [mul_left_comm (r-1),extent_eq] at a
  have b : ((r-1:ℕ):ℝ)*D ≤ (r:ℝ)*(2*components r D) := by exact_mod_cast a
  rw [Nat.cast_sub v,Nat.cast_one] at b
  apply le_of_mul_le_mul_left _ (show 0 < (r:ℝ) by positivity)
  linarith only [b,mul_le_mul_of_nonneg_right z (Nat.cast_nonneg (α:=ℝ) D)]

end
end EpsNets3D.Transversals.Window16
