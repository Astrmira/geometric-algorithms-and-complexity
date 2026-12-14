module

public import EpsNetsAnalysis.Transversals.Remaining.ScaleChoice
public import EpsNetsAnalysis.Transversals.Remaining.Anchored

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

def alphabet (h : ℕ) := 3*magnitude (4*h) (8*h)
abbrev Book (h L : ℕ) := Tag h (8*h) (alphabet h*L)
def amount (n k h L : ℕ) := Fintype.card (Core n k (Book h L))
def extent (k h : ℕ) := 1+(k+1)^2*(8*h)^h*(alphabet h)^h
def factorSize (k h : ℕ) := (2^h*2*extent k h)^4

theorem book_size (n k h L : ℕ) :
    amount n k h L = n+(k+n*n)*(k+1)*(8*h)^h*(alphabet h)^h*L^h := by
  simp [amount,Core,Check,Book,Tag,Picks]
  ring

theorem core_cap {n k h L : ℕ} (a : 0 < L) :
    amount n k h L ≤ extent k h*(n+1)^2*L^h := by
  have b : k+n*n ≤ (k+1)*(n+1)^2 := by
    linarith only [Nat.zero_le (k*n^2),Nat.zero_le (k*n),Nat.zero_le n]
  have c : n ≤ (n+1)^2*L^h :=
    (show n ≤ (n+1)^2 by nlinarith).trans (Nat.le_mul_of_pos_right _ (pow_pos a h))
  rw [book_size]
  unfold extent
  apply (Nat.add_le_add c (Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _
    (Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _ b))))).trans_eq
  ring

theorem scales_exist (n k h : ℕ) (p : 0 < h) :
    ∃ L : ℕ, 0 < L ∧ 2*(amount n k h L)^2 < L^(4*h) ∧
      L^(4*h) ≤ factorSize k h*(n+1)^8 := by
  obtain ⟨L,y,u,v⟩ := below_power p
    (show 0 < extent k h*(n+1)^2 by unfold extent;positivity)
  exact ⟨L,y,many_anchors u (core_cap y),root_poly v⟩

theorem sites_cap {n k h L : ℕ} (a : 2*(amount n k h L)^2 < L^(4*h))
    (b : L^(4*h) ≤ factorSize k h*(n+1)^8) :
    Fintype.card (Sites (L^(4*h)) n k (Book h L)) ≤ 2*factorSize k h*(n+1)^8 := by
  have u : amount n k h L ≤ (amount n k h L)^2 := Nat.le_self_pow (by decide) _
  rw [Fintype.card_sum,Fintype.card_fin]
  change L^(4*h)+amount n k h L ≤ _
  linarith only [a,b,u,Nat.zero_le (amount n k h L)]

end
end EpsNets3D.Transversals.Parametric
