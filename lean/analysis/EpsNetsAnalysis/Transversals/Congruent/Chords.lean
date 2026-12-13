module

public import EpsNetsAnalysis.BinaryGrid
public import Mathlib.Analysis.Complex.Basic
public import Mathlib.Analysis.Complex.ExponentialBounds

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

def den (K i : ℕ) := K*8^i
def gap (K i : ℕ) : ℝ := 1/den K i

theorem den_lo (k : 1 ≤ K) (i : ℕ) : 1 ≤ den K i :=
  Nat.mul_pos k (by positivity)

theorem den_inc (K i : ℕ) : den K (i+1) = 8 * den K i := by
  unfold den
  rw [pow_succ]
  ring

theorem gap_lo (k : 1 ≤ K) (i : ℕ) : 0 < gap K i :=
  one_div_pos.mpr (by exact_mod_cast den_lo k i)

theorem gap_high (k : 1 ≤ K) (i : ℕ) : gap K i ≤ 1 :=
  (div_le_one (by exact_mod_cast (den_lo k i : 0 < den K i))).mpr
    (by exact_mod_cast den_lo k i)

theorem gap_step (K i : ℕ) : gap K (i+1) = gap K i / 8 := by
  simp only [gap,den_inc,Nat.cast_mul,Nat.cast_ofNat]
  rw [mul_comm,div_div]

theorem gap_anti (k : 1 ≤ K) (m : i ≤ d) : gap K d ≤ gap K i := by
  apply one_div_le_one_div_of_le (by exact_mod_cast (den_lo k i : 0 < den K i))
  exact_mod_cast (show den K i ≤ den K d from Nat.mul_le_mul_left K
    (Nat.pow_le_pow_right (by decide) m))

def rot (u : ℝ) : ℂ := ⟨(u^2-1)/(u^2+1),2*u/(u^2+1)⟩

theorem rot_unit (u : ℝ) : ‖rot u‖ = 1 := by
  have h : ‖rot u‖^2 = 1 := by
    rw [Complex.sq_norm]
    simp only [rot,Complex.normSq_mk]
    field_simp
    ring
  nlinarith [norm_nonneg (rot u)]

theorem rot_sq (u : ℝ) : ‖rot u - 1‖^2 = 4/(u^2+1) := by
  rw [Complex.sq_norm,Complex.normSq_apply,Complex.sub_re,Complex.sub_im]
  simp only [rot,Complex.one_re,Complex.one_im,sub_zero]
  field_simp
  ring

theorem chords {u : ℝ} (h : 8 ≤ u) :
    15/8*(1/u) ≤ ‖rot u - 1‖ ∧ ‖rot u - 1‖ < 2*(1/u) := by
  have p : 0 < u := by linarith
  have r := norm_nonneg (rot u - 1)
  constructor
  · have lo : (15/8*(1/u))^2 ≤ ‖rot u - 1‖^2 := by
      rw [rot_sq]
      field_simp
      nlinarith
    nlinarith
  have hi : ‖rot u - 1‖^2 < (2*(1/u))^2 := by
    rw [rot_sq]
    field_simp
    linarith
  nlinarith [show 0 < 1/u by positivity]

end
end EpsNets3D.Transversals.UnitBall
