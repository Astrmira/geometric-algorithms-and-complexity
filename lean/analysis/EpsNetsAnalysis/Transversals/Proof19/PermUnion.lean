module

public import EpsNetsAnalysis.Transversals.Proof19.PermEscape

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I : Type} [Fintype I] {q n a : ℕ} {U V W D : Finset I}

def pairs (I : Type) [Fintype I] (q a : ℕ) :=
  powersetCard a (univ : Finset I) ×ˢ powersetCard (2*q) (univ:Finset I)

def failure (q a : ℕ) (w : Pair I) := ∃ P ∈ pairs I q a, trap P w

theorem single (n : Fintype.card I = 2050*q) (p : 0 < q) (u : 32*q ≤ a) (v : a ≤ 1025*q) :
    Sample.chance (failure (I:=I) q a) ≤ 1/(2:ℝ)^(82*q) := by
  apply le_trans (Sample.union (pairs I q a) trap)
  have h (P) (b : P ∈ pairs I q a) :
      Sample.chance (trap P) ≤ ((2:ℝ)^(26*q) / ((2050*q).choose a:ℝ))^2 := by
    obtain ⟨g,c⟩ := mem_product.mp b
    exact trap_size n p u v (mem_powersetCard.mp g).2 (mem_powersetCard.mp c).2
  apply le_trans (sum_le_sum h)
  rw [sum_const,nsmul_eq_mul,pairs,card_product,card_powersetCard,card_powersetCard,
    card_univ,n,Nat.cast_mul]
  have k := ratio (by positivity : 0 < (2:ℝ)^q)
    (x:=((2050*q).choose a:ℝ)) (y:=((2050*q).choose (2*q):ℝ))
  simpa only [←pow_mul,mul_comm q] using k
    (by rw [←pow_mul,mul_comm q];exact down p u v)
    (by rw [←pow_mul,mul_comm q];exact up p)

theorem terms (p : 0 < q) : ((Icc (32*q) (1025*q)).card:ℝ) < 2^(82*q) := by
  have h : (Icc (32*q) (1025*q)).card ≤ 1025*q+1 := by
    rw [Nat.card_Icc];omega
  have l := Nat.lt_two_pow_self (n:=q)
  have j := Nat.pow_le_pow_right (by decide : 0 < 2) (by omega : 11+q ≤ 82*q)
  rw [pow_add] at j
  norm_num at j
  exact_mod_cast (by omega : (Icc (32*q) (1025*q)).card < 2^(82*q))

end
end EpsNets3D.Transversals.Hard.Limited
