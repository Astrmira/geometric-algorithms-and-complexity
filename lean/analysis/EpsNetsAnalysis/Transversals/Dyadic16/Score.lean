module

public import EpsNetsAnalysis.Transversals.Dyadic16.Heavy
public import EpsNetsAnalysis.Transversals.Transfer16.Signs

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

open Embedding16

def digit (k s : ℕ) : ℝ := bits 4 k s

def penalty (k i u x : ℕ) :=
  9*((4:ℝ)^(k-i))^2 * (digit k x - digit k u)^2

theorem digit_le (k x : ℕ) : digit k x ≤ 4^k := by
  have p := bits_tail (B:=4) (by decide) k x
  norm_num at p
  unfold digit
  linarith [show (0:ℝ) ≤ 4^k by positivity]

theorem same (m : i ≤ k) {x a : ℕ} (e : x / 2^i = a) :
    penalty k i (a*2^i) x < ((4:ℝ)^k)^2 := by
  obtain ⟨u,v⟩ := within (B:=4) (by decide) m e
  norm_num at v
  have p : (4:ℝ)^(k-i)*4^i = 4^k := by rw [←pow_add,Nat.sub_add_cancel m]
  have t := mul_lt_mul_of_pos_left v (show (0:ℝ)<4^(k-i) by positivity)
  have c := mul_nonneg (show 0 ≤ (4:ℝ)^(k-i) by positivity) u
  let z := (4:ℝ)^(k-i)*(digit k x-digit k (a*2^i))
  have a₁ : 3*z < 4^k := by unfold z digit; linarith only [p,t]
  have b : 0 ≤ z := c
  have g := pow_lt_pow_left₀ a₁ (by positivity) (by decide : (2:ℕ) ≠ 0)
  unfold z at g
  unfold penalty
  linarith only [g]

theorem away {x a : ℕ} (m : i ≤ k) (p : x < 2^k) (t : a*2^i < 2^k) (e : x / 2^i ≠ a) :
    4*((4:ℝ)^k)^2 < penalty k i (a*2^i) x := by
  have u := across (B:=4) (by decide) m p t e
  norm_num at u
  have q : (4:ℝ)^(k-i)*4^i = 4^k := by rw [←pow_add,Nat.sub_add_cancel m]
  have v := mul_lt_mul_of_pos_left u (show (0:ℝ)<4^(k-i) by positivity)
  have b : 2*(4:ℝ)^k < 3*((4:ℝ)^(k-i)*|digit k x-digit k (a*2^i)|) := by
    unfold digit
    linarith only [q,v]
  have g := pow_lt_pow_left₀ b (by positivity) (by decide : (2:ℕ) ≠ 0)
  rw [mul_pow,mul_pow,mul_pow,sq_abs] at g
  unfold penalty
  linarith only [g]

def score (k : ℕ) (r : Label) (z : Cell) :=
  3*((4:ℝ)^k)^2-penalty k r.1 (corner k r).1 z.1-penalty k (k-r.1) (corner k r).2 z.2

theorem score_sign (r : Piece k s) (z : Square k) :
    (hit k z.val r.val → 1 ≤ score k r.val z.val) ∧
    (¬hit k z.val r.val → score k r.val z.val ≤ -1) := by
  have m := (mem_labels.mp (full r)).1
  have l := Nat.sub_le k r.val.1
  have p := mem_cells.mp z.property
  have t := mem_cells.mp (corner_mem (full r))
  have a := one_le_pow₀ (one_le_pow₀ (by norm_num : (1:ℝ)≤4) (n:=k)) (n:=2)
  unfold score corner
  dsimp only
  unfold corner at t
  dsimp only at t
  constructor
  · rintro ⟨x,y⟩
    linarith only [same m x,same l y,a]
  intro n
  by_cases h : z.val.1/2^r.val.1 = 2*r.val.2.1
  · have g := away l p.2 t.2 (fun e => n ⟨h,e⟩)
    have y : 0 ≤ penalty k r.val.1 (2*r.val.2.1*2^r.val.1) z.val.1 := by
      unfold penalty;positivity
    linarith only [g,y,a]
  have g := away m p.1 t.1 h
  have y : 0 ≤ penalty k (k-r.val.1) (2*r.val.2.2*2^(k-r.val.1)) z.val.2 := by
    unfold penalty;positivity
  linarith only [g,y,a]

end
end EpsNets3D.Transversals.Dyadic16
