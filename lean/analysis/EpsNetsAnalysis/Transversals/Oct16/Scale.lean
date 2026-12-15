module

public import EpsNetsAnalysis.Transversals.Oct16.Data
public import EpsNetsAnalysis.Transversals.Oct16.Errors

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

def radix (k : ℕ) := (8:ℝ)^k
def big (b k : ℕ) := (b:ℝ)*radix k
def digits (k n : ℕ) : ℝ := bits 8 k n
def height (k i : ℕ) := radix (k-i)
def factor (k i : ℕ) := (height k i ^ 2 / radix k)^2
def col (r : Dyadic16.Piece k true) := digits k (corner k r.val).1
def line (r : Dyadic16.Piece k true) := digits k (corner k r.val).2
def dx (a : Data b k) := digits k (2*(a.1:ℕ))
def dy (a : Data b k) (i : Fin b) := digits k (a.2 i).2

theorem radix_one (k : ℕ) : 1 ≤ radix k := one_le_pow₀ (by norm_num)

theorem radix_le (a : 1 ≤ b) (k : ℕ) : radix k ≤ big b k :=
  le_mul_of_one_le_left (by unfold radix; positivity) (by exact_mod_cast a)

theorem big_enough (a : 1 ≤ b) (p : 1 ≤ k) : 8 ≤ big b k :=
  le_trans (le_self_pow₀ (by norm_num) (by omega)) (radix_le a k)

theorem digit_abs (a : 1 ≤ b) (k x : ℕ) : |digits k x| ≤ big b k := by
  have u := bits_tail (B:=8) (by decide) k x
  norm_num at u
  apply le_trans _ (radix_le a _)
  rw [abs_of_nonneg (by unfold digits;positivity)]
  unfold digits radix
  linarith [show (0:ℝ)≤8^k by positivity]

theorem digit_unique {i j : ℕ} (s : i < 2^k) (t : j < 2^k)
    (e : digits k i = digits k j) : i=j :=
  bits_injective (by decide : 2 ≤ 8) s t (Nat.cast_injective (R:=ℝ) e)

theorem height_one (k i : ℕ) : 1 ≤ height k i := radix_one _

theorem height_pos (k i : ℕ) : 0 < height k i := zero_lt_one.trans_le (height_one ..)

theorem height_le (a : 1 ≤ b) (k i : ℕ) : height k i ≤ big b k :=
  (pow_le_pow_right₀ (by norm_num : (1:ℝ)≤8) (Nat.sub_le k i)).trans (radix_le a k)

theorem factor_pos (k i : ℕ) : 0 < factor k i := by unfold factor height radix;positivity

theorem factor_le (a : 1 ≤ b) (k i : ℕ) :
    Embedding16.budget (big b k) 4 (factor k i) := by
  have h := one_budget (show |height k i| ≤ big b k by rw [abs_of_pos (height_pos ..)]; exact height_le a _ _)
  exact ((h.pow 2).div (radix_one k)).pow 2

theorem factor_eq (m : i ≤ k) :
    factor k i * (radix i)^2 = (height k i)^2 := by
  have h : radix k = height k i*radix i := by
    unfold height radix
    rw [←pow_add,Nat.sub_add_cancel m]
  unfold factor
  rw [h]
  have := height_pos k i
  have := zero_lt_one.trans_le (radix_one i)
  field_simp

theorem factor_unique (m : i ≤ k) (n : j ≤ k) (e : factor k i=factor k j) : i=j := by
  have hp : 0 < radix k := zero_lt_one.trans_le (radix_one k)
  have v := (sq_eq_sq₀ (by positivity) (by positivity)).mp
    (show (height k i ^ 2 / radix k)^2=(height k j ^ 2/radix k)^2 from e)
  have z := (sq_eq_sq₀ (height_pos k i).le (height_pos k j).le).mp
    ((div_left_inj₀ hp.ne').mp v)
  have f := (pow_right_strictMono₀ (by norm_num : (1:ℝ)<8)).injective
    (show (8:ℝ)^(k-i)=8^(k-j) from z)
  omega

end
end EpsNets3D.Transversals.Oct16
