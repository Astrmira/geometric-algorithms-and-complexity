module

public import EpsNetsAnalysis.Transversals.Proof19.TwoGaps

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

def Fits (k a x : ℕ) := x ≤ 2^(a*k)

variable {a c x y : ℕ}

theorem Fits.raise (h : Fits k a x) (w : a ≤ c) : Fits k c x :=
  le_trans h (Nat.pow_le_pow_right (by decide) (Nat.mul_le_mul_right k w))

theorem Fits.product (h : Fits k a x) (g : Fits k c y) : Fits k (a+c) (x*y) := by
  unfold Fits
  rw [add_mul,pow_add]
  exact Nat.mul_le_mul h g

theorem Fits.pow (h : Fits k a x) (r : ℕ) : Fits k (r*a) (x^r) := by
  unfold Fits
  rw [mul_assoc,mul_comm r,pow_mul]
  exact Nat.pow_le_pow_left h r

theorem Fits.double (h : Fits k a x) (g : Fits k a y) (p : 0 < k) :
    Fits k (a+1) (x+y) := by
  unfold Fits at *
  rw [add_mul,one_mul,pow_add]
  have r : 2 ≤ 2^k := Nat.le_pow p
  exact le_trans (by omega : x+y ≤ 2^(a*k)*2) (Nat.mul_le_mul_left _ r)

theorem const (p : 0 < k) (w : x ≤ 2^a) : Fits k a x :=
  w.trans (Nat.pow_le_pow_right (by decide) (Nat.le_mul_of_pos_right _ p))

theorem linear (k : ℕ) : Fits k 1 k := by
  rw [Fits,one_mul];exact Nat.lt_two_pow_self.le

theorem four (k : ℕ) : Fits k 2 (4^k) := by
  rw [Fits,pow_mul];exact le_rfl

theorem dep (p : 0 < k) : Fits k 4 (density k) :=
  (const p (by decide : 4 ≤ 2^2)).product (four k)

theorem coefficient (p : 0 < k) :
    Fits k 11 (Sample.allowance k (density k)) := by
  have a := const p (by decide : 4 ≤ 2^2)
  exact a.product (((a.product (dep p)).product (linear k)).product (four k))

end
end EpsNets3D.Transversals.Hard.Rate
