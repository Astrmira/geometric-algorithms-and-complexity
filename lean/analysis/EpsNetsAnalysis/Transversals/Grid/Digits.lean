module

public import EpsNetsAnalysis.BinaryGrid

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


variable {B d i j s x y : ℕ}

/-- 将非负整数的低 d 个二进位按新的整数进位基数读出。 -/
def bits (B : ℕ) : ℕ → ℕ → ℕ
  | 0, _ => 0
  | d+1, x => B * bits B d (x/2) + x%2

theorem low_bits (i x : ℕ) (b : 2 ≤ B) : (B-1)*bits B i x + 1 ≤ B^i := by
  induction i generalizing x with
  | zero => simp [bits]
  | succ i ih =>
    rw [bits,pow_succ']
    have e : (B-1)*(x%2) ≤ B-1 := (Nat.mul_le_mul_left _ (show x%2 ≤ 1 by omega)).trans_eq (Nat.mul_one _)
    have v := Nat.mul_le_mul_left B (ih (x/2))
    rw [Nat.mul_add,Nat.mul_one] at v
    rw [Nat.mul_add,← Nat.mul_assoc,Nat.mul_comm (B-1) B,Nat.mul_assoc]
    omega

theorem append_bits (B i j x : ℕ) :
    bits B (i+j) x = B^i * bits B j (x/2^i) + bits B i x := by
  induction i generalizing x with
  | zero => simp [bits]
  | succ i ih =>
    rw [Nat.succ_add,bits,ih,bits,pow_succ',pow_succ',←Nat.div_div_eq_div_mul]
    ring

theorem trail_zero (B i x : ℕ) : bits B i (x*2^i) = 0 := by
  induction i with
  | zero => rfl
  | succ i ih => simp [bits,pow_succ,←Nat.mul_assoc,ih]

theorem bits_injective (b : 2 ≤ B) (p : x < 2^d) (q : y < 2^d)
    (e : bits B d x = bits B d y) : x = y := by
  induction d generalizing x y with
  | zero => simp at p q;omega
  | succ d ih =>
    simp only [bits] at e
    have eq : bits B d (x/2) = bits B d (y/2) := by
      rcases lt_trichotomy (bits B d (x/2)) (bits B d (y/2)) with h|h|h
      · have := Nat.mul_le_mul_left B (Nat.succ_le_of_lt h)
        rw [Nat.mul_succ] at this
        omega
      · exact h
      have := Nat.mul_le_mul_left B (Nat.succ_le_of_lt h)
      rw [Nat.mul_succ] at this
      omega
    rw [pow_succ] at p q
    have g := ih (by omega : x/2 < 2^d) (by omega : y/2 < 2^d) eq
    rw [eq] at e
    omega

theorem bits_tail (b : 2 ≤ B) (d s : ℕ) :
    (bits B d s:ℝ) < (B:ℝ)^d / (B-1) := by
  have l := low_bits d s b
  have p : (2:ℝ) ≤ B := by exact_mod_cast b
  rw [lt_div_iff₀ (by linarith),mul_comm]
  have e : (((B-1:ℕ):ℝ))*bits B d s < (B:ℝ)^d := by exact_mod_cast (show (B-1)*bits B d s < B^d by omega)
  rwa [Nat.cast_sub (by omega),Nat.cast_one] at e

end
end EpsNets3D.Transversals.Grid
