module

public import EpsNetsAnalysis.Transversals.Grid.Horizontal
public import Mathlib.Data.Nat.Sqrt

@[expose] public section

namespace EpsNets3D.Transversals.Short
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Grid
variable {d i s t x : ℕ} {r : Label} {z : Cell}

def digitX (d : ℕ) := 4096*(4^d)^2
def digitY (d t : ℕ) := 4^d + bits 4 d t
def numerator (E T V : ℕ) := Nat.sqrt ((256*E*T)^2-(128*E*V)^2)
def offset (E T V : ℕ) := (numerator E T V:ℝ)/(256*E)

theorem vertical_range (d t : ℕ) :
    (4:ℝ)^d ≤ digitY d t ∧ (digitY d t:ℝ) < 4*(4:ℝ)^d/3 := by
  have g := bits_tail (B := 4) (by decide) d t
  norm_num at g
  simp only [digitY,Nat.cast_add,Nat.cast_pow,Nat.cast_ofNat]
  exact ⟨le_add_of_nonneg_right (Nat.cast_nonneg _),by linarith⟩

theorem floor_gap {E T V : ℕ} (a : 1 ≤ V) (b : V ≤ E) (c : E ≤ T) (u : (T:ℝ) < 4*E/3) :
    0 ≤ offset E T V ∧ offset E T V ≤ T ∧
    (V:ℝ)^2/4 ≤ (T:ℝ)^2-offset E T V^2 ∧
    (T:ℝ)^2-offset E T V^2 < 17*(V:ℝ)^2/64 := by
  have x : 1 ≤ (V:ℝ) := by exact_mod_cast a
  have ep : 1 ≤ (E:ℝ) := by exact_mod_cast a.trans b
  have p : 0 < (E:ℝ) := by linarith
  have h : (128*E*V)^2 ≤ (256*E*T)^2 := Nat.pow_le_pow_left
    (Nat.mul_le_mul (Nat.mul_le_mul_right _ (by decide : 128 ≤ 256)) (b.trans c)) 2
  have l : (numerator E T V)^2 ≤ (256*E*T)^2-(128*E*V)^2 := Nat.sqrt_le' _
  have g : (256*E*T)^2-(128*E*V)^2 < (numerator E T V+1)^2 := Nat.lt_succ_sqrt' _
  have l' := Nat.cast_le (α := ℝ) |>.mpr l
  have g' := Nat.cast_lt (α := ℝ) |>.mpr g
  rw [Nat.cast_sub h] at l' g'
  push_cast at l' g'
  have w : (numerator E T V:ℝ) ≤ 256*(E:ℝ)*T := by
    nlinarith [sq_nonneg (128*(E:ℝ)*V),show 0 ≤ 256*(E:ℝ)*T by positivity]
  unfold offset
  refine ⟨by positivity, (div_le_iff₀ (by positivity)).mpr (by linarith),?_,?_⟩
  · field_simp
    linarith only [l']
  have l1 : 2*(numerator E T V:ℝ)+1 ≤ 1024*(E:ℝ)^2*V^2 := by
    have q := mul_lt_mul_of_pos_left u p
    have e : 1 ≤ (V:ℝ)^2 := one_le_pow₀ x
    nlinarith [mul_le_mul_of_nonneg_left e (sq_nonneg (E:ℝ)),one_le_pow₀ ep (n := 2)]
  field_simp
  linarith only [g',l1]

end
end EpsNets3D.Transversals.Short
